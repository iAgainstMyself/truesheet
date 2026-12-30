import type { ImageFitId, ImagePlacement } from "./design";

export type PlacedImage = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function placeImage(
  box: { x: number; y: number; width: number; height: number },
  imageWidth: number,
  imageHeight: number,
  placement: ImagePlacement,
): PlacedImage {
  const fit: ImageFitId = placement.fit;
  const scale = Math.max(0.1, placement.scalePct / 100);
  const safeW = Math.max(imageWidth, 1);
  const safeH = Math.max(imageHeight, 1);
  const boxRatio = box.width / box.height;
  const imgRatio = safeW / safeH;
  let width: number;
  let height: number;
  if (fit === "fill") {
    if (imgRatio > boxRatio) {
      height = box.height;
      width = height * imgRatio;
    } else {
      width = box.width;
      height = width / imgRatio;
    }
  } else if (imgRatio > boxRatio) {
    width = box.width;
    height = width / imgRatio;
  } else {
    height = box.height;
    width = height * imgRatio;
  }
  width *= scale;
  height *= scale;
  const x = box.x + (box.width - width) / 2 + (placement.offsetXPct / 100) * box.width;
  const y = box.y + (box.height - height) / 2 + (placement.offsetYPct / 100) * box.height;
  return { x, y, width, height };
}
