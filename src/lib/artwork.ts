import type { Artwork } from "./design";

const MAX_BYTES = 12 * 1024 * 1024;

function blobFromBytes(bytes: Uint8Array, type: string): Blob {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return new Blob([copy], { type });
}

function readFileBytes(file: File): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.readAsArrayBuffer(file);
  });
}

function loadImageElement(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not decode that image."));
    image.src = url;
  });
}

function detectKind(file: File, bytes: Uint8Array): Artwork["kind"] | null {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  if (type === "image/png" || name.endsWith(".png") || (bytes[0] === 0x89 && bytes[1] === 0x50)) return "png";
  if (type === "image/jpeg" || name.endsWith(".jpg") || name.endsWith(".jpeg") || (bytes[0] === 0xff && bytes[1] === 0xd8)) {
    return "jpg";
  }
  if (type === "image/svg+xml" || name.endsWith(".svg")) return "svg";
  return null;
}

async function rasterizeSvg(svgBytes: Uint8Array, widthPx: number, heightPx: number): Promise<Uint8Array> {
  const blob = blobFromBytes(svgBytes, "image/svg+xml");
  const url = URL.createObjectURL(blob);
  try {
    const image = await loadImageElement(url);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(widthPx));
    canvas.height = Math.max(1, Math.round(heightPx));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is unavailable.");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => (result ? resolve(result) : reject(new Error("Could not rasterize SVG."))), "image/png");
    });
    return new Uint8Array(await pngBlob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function artworkFromFile(
  file: File,
  labelWidthMm: number,
  labelHeightMm: number,
): Promise<Artwork> {
  if (file.size > MAX_BYTES) {
    throw new Error("Artwork must be 12 MB or smaller.");
  }
  const originalBytes = await readFileBytes(file);
  const kind = detectKind(file, originalBytes);
  if (!kind) {
    throw new Error("Upload a PNG, JPG, or SVG file.");
  }

  if (kind === "svg") {
    const previewUrl = URL.createObjectURL(blobFromBytes(originalBytes, "image/svg+xml"));
    const image = await loadImageElement(previewUrl);
    const pxW = Math.max(image.naturalWidth || 0, Math.round((labelWidthMm / 25.4) * 300), 300);
    const pxH = Math.max(image.naturalHeight || 0, Math.round((labelHeightMm / 25.4) * 300), 300);
    const embedBytes = await rasterizeSvg(originalBytes, pxW, pxH);
    return {
      name: file.name,
      kind,
      mime: "image/svg+xml",
      originalBytes,
      embedBytes,
      embedFormat: "png",
      pixelWidth: pxW,
      pixelHeight: pxH,
      previewUrl,
    };
  }

  const mime = kind === "png" ? "image/png" : "image/jpeg";
  const previewUrl = URL.createObjectURL(blobFromBytes(originalBytes, mime));
  const image = await loadImageElement(previewUrl);
  return {
    name: file.name,
    kind,
    mime,
    originalBytes,
    embedBytes: originalBytes,
    embedFormat: kind,
    pixelWidth: image.naturalWidth,
    pixelHeight: image.naturalHeight,
    previewUrl,
  };
}

export async function refreshSvgRaster(artwork: Artwork, labelWidthMm: number, labelHeightMm: number): Promise<Artwork> {
  if (artwork.kind !== "svg") return artwork;
  const pxW = Math.max(artwork.pixelWidth, Math.round((labelWidthMm / 25.4) * 300), 300);
  const pxH = Math.max(artwork.pixelHeight, Math.round((labelHeightMm / 25.4) * 300), 300);
  const embedBytes = await rasterizeSvg(artwork.originalBytes, pxW, pxH);
  return { ...artwork, embedBytes, pixelWidth: pxW, pixelHeight: pxH };
}
