import {
  appendBezierCurve,
  clip,
  closePath,
  endPath,
  moveTo,
  popGraphicsState,
  pushGraphicsState,
  rectangle,
  setLineWidth,
  setStrokingRgbColor,
  stroke,
  type PDFPage,
} from "pdf-lib";
import type { LabelShape } from "../templates";

const KAPPA = 0.5522847498;

export type BoxPt = {
  xPt: number;
  yPt: number;
  widthPt: number;
  heightPt: number;
};

function ellipsePath(page: PDFPage, box: BoxPt): void {
  const cx = box.xPt + box.widthPt / 2;
  const cy = box.yPt + box.heightPt / 2;
  const rx = box.widthPt / 2;
  const ry = box.heightPt / 2;
  const ox = rx * KAPPA;
  const oy = ry * KAPPA;
  page.pushOperators(
    moveTo(cx + rx, cy),
    appendBezierCurve(cx + rx, cy + oy, cx + ox, cy + ry, cx, cy + ry),
    appendBezierCurve(cx - ox, cy + ry, cx - rx, cy + oy, cx - rx, cy),
    appendBezierCurve(cx - rx, cy - oy, cx - ox, cy - ry, cx, cy - ry),
    appendBezierCurve(cx + ox, cy - ry, cx + rx, cy - oy, cx + rx, cy),
    closePath(),
  );
}

export function beginShapeClip(page: PDFPage, shape: LabelShape, box: BoxPt): void {
  page.pushOperators(pushGraphicsState());
  if (shape === "rect") {
    page.pushOperators(rectangle(box.xPt, box.yPt, box.widthPt, box.heightPt), clip(), endPath());
    return;
  }
  ellipsePath(page, box);
  page.pushOperators(clip(), endPath());
}

export function endShapeClip(page: PDFPage): void {
  page.pushOperators(popGraphicsState());
}

export function strokeShape(
  page: PDFPage,
  shape: LabelShape,
  box: BoxPt,
  color: { r: number; g: number; b: number },
  lineWidthPt: number,
): void {
  page.pushOperators(
    pushGraphicsState(),
    setStrokingRgbColor(color.r, color.g, color.b),
    setLineWidth(lineWidthPt),
  );
  if (shape === "rect") {
    page.pushOperators(rectangle(box.xPt, box.yPt, box.widthPt, box.heightPt), stroke());
  } else {
    ellipsePath(page, box);
    page.pushOperators(stroke());
  }
  page.pushOperators(popGraphicsState());
}

export function insetBox(box: BoxPt, insetPt: number): BoxPt {
  return {
    xPt: box.xPt + insetPt,
    yPt: box.yPt + insetPt,
    widthPt: Math.max(0, box.widthPt - insetPt * 2),
    heightPt: Math.max(0, box.heightPt - insetPt * 2),
  };
}

export function expandBox(box: BoxPt, outsetPt: number): BoxPt {
  return {
    xPt: box.xPt - outsetPt,
    yPt: box.yPt - outsetPt,
    widthPt: box.widthPt + outsetPt * 2,
    heightPt: box.heightPt + outsetPt * 2,
  };
}
