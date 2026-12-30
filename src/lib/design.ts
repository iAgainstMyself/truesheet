export type FontFamilyId = "baskerville" | "sourceSans";
export type FontWeightId = "regular" | "semibold" | "bold";
export type TextAlignId = "left" | "center" | "right";
export type ImageFitId = "fit" | "fill";
export type VerticalAlignId = "top" | "center";

export type TextLayer = {
  id: "title" | "subtitle" | "details" | "batch";
  label: string;
  text: string;
  fontFamily: FontFamilyId;
  fontSizePt: number;
  fontWeight: FontWeightId;
  align: TextAlignId;
  color: string;
};

export type Artwork = {
  name: string;
  kind: "png" | "jpg" | "svg";
  mime: string;
  /** Original upload bytes. PNG and JPEG are embedded without re-encoding. */
  originalBytes: Uint8Array;
  /** Bytes embedded in the PDF. Same as original for PNG/JPEG; 300 DPI raster for SVG. */
  embedBytes: Uint8Array;
  embedFormat: "png" | "jpg";
  pixelWidth: number;
  pixelHeight: number;
  previewUrl: string;
};

export type ImagePlacement = {
  fit: ImageFitId;
  scalePct: number;
  offsetXPct: number;
  offsetYPct: number;
};

export type LabelDesign = {
  layers: TextLayer[];
  image: ImagePlacement;
  showDieCutOutline: boolean;
  showSafeArea: boolean;
  verticalAlign: VerticalAlignId;
  background: string;
};

export const DESIGN_STORAGE_KEY = "truesheet.design.v1";

export const DEFAULT_LAYERS: TextLayer[] = [
  {
    id: "title",
    label: "Title / product name",
    text: "Wildflower Honey",
    fontFamily: "baskerville",
    fontSizePt: 11,
    fontWeight: "bold",
    align: "center",
    color: "#241c14",
  },
  {
    id: "subtitle",
    label: "Subtitle / scent / flavor",
    text: "Raw · Small batch",
    fontFamily: "sourceSans",
    fontSizePt: 8,
    fontWeight: "semibold",
    align: "center",
    color: "#6b3a2a",
  },
  {
    id: "details",
    label: "Ingredients / weight",
    text: "Ingredients: honey · Net wt 250 g",
    fontFamily: "sourceSans",
    fontSizePt: 6,
    fontWeight: "regular",
    align: "center",
    color: "#3d342c",
  },
  {
    id: "batch",
    label: "Batch / expiry",
    text: "Batch 12 · Best before Dec 2027",
    fontFamily: "sourceSans",
    fontSizePt: 5.5,
    fontWeight: "regular",
    align: "center",
    color: "#5c5148",
  },
];

export const DEFAULT_DESIGN: LabelDesign = {
  layers: DEFAULT_LAYERS,
  image: {
    fit: "fit",
    scalePct: 100,
    offsetXPct: 0,
    offsetYPct: 0,
  },
  showDieCutOutline: false,
  showSafeArea: true,
  verticalAlign: "center",
  background: "#fffdf8",
};

export function cloneDesign(design: LabelDesign = DEFAULT_DESIGN): LabelDesign {
  return {
    ...design,
    layers: design.layers.map((layer) => ({ ...layer })),
    image: { ...design.image },
  };
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const raw = hex.replace("#", "").trim();
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const n = Number.parseInt(full, 16);
  if (!Number.isFinite(n) || full.length !== 6) {
    return { r: 0.14, g: 0.11, b: 0.08 };
  }
  return {
    r: ((n >> 16) & 255) / 255,
    g: ((n >> 8) & 255) / 255,
    b: (n & 255) / 255,
  };
}

export function fontFileFor(family: FontFamilyId, weight: FontWeightId): string {
  if (family === "baskerville") {
    return weight === "regular" ? "/fonts/LibreBaskerville-Regular.ttf" : "/fonts/LibreBaskerville-Bold.ttf";
  }
  if (weight === "bold") return "/fonts/SourceSans3-Bold.ttf";
  if (weight === "semibold") return "/fonts/SourceSans3-Semibold.ttf";
  return "/fonts/SourceSans3-Regular.ttf";
}

type StoredDesign = Omit<LabelDesign, never> & {
  templateId?: string;
};

export function loadStoredDesign(): { design: LabelDesign; templateId?: string } {
  if (typeof window === "undefined") return { design: cloneDesign() };
  try {
    const raw = window.localStorage.getItem(DESIGN_STORAGE_KEY);
    if (!raw) return { design: cloneDesign() };
    const parsed = JSON.parse(raw) as StoredDesign;
    const design = cloneDesign({
      ...DEFAULT_DESIGN,
      ...parsed,
      layers: DEFAULT_LAYERS.map((fallback) => {
        const found = parsed.layers?.find((layer) => layer.id === fallback.id);
        return found ? { ...fallback, ...found } : { ...fallback };
      }),
      image: { ...DEFAULT_DESIGN.image, ...parsed.image },
    });
    return { design, templateId: parsed.templateId };
  } catch {
    return { design: cloneDesign() };
  }
}

export function saveStoredDesign(design: LabelDesign, templateId: string): void {
  if (typeof window === "undefined") return;
  const payload = {
    templateId,
    layers: design.layers,
    image: design.image,
    showDieCutOutline: design.showDieCutOutline,
    showSafeArea: design.showSafeArea,
    verticalAlign: design.verticalAlign,
    background: design.background,
  };
  window.localStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify(payload));
}
