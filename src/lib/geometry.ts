import type { Calibration } from "./calibration";
import { DEFAULT_CALIBRATION } from "./calibration";
import { mmToPt } from "./units";
import type { LabelTemplate, PaperSpec } from "./templates";
import { paperOf } from "./templates";

export type LabelCellMm = {
  index: number;
  col: number;
  row: number;
  xMm: number;
  yFromTopMm: number;
  widthMm: number;
  heightMm: number;
};

export type LabelCellPt = {
  index: number;
  col: number;
  row: number;
  xPt: number;
  yPt: number;
  widthPt: number;
  heightPt: number;
  centerXPt: number;
  centerYPt: number;
};

export function cellIndex(template: LabelTemplate, col: number, row: number): number {
  return row * template.cols + col;
}

export function cellCoord(template: LabelTemplate, index: number): { col: number; row: number } {
  return { col: index % template.cols, row: Math.floor(index / template.cols) };
}

export function labelCellsMm(template: LabelTemplate): LabelCellMm[] {
  const cells: LabelCellMm[] = [];
  for (let row = 0; row < template.rows; row += 1) {
    for (let col = 0; col < template.cols; col += 1) {
      cells.push({
        index: cellIndex(template, col, row),
        col,
        row,
        xMm: template.leftMarginMm + col * template.hPitchMm,
        yFromTopMm: template.topMarginMm + row * template.vPitchMm,
        widthMm: template.labelWidthMm,
        heightMm: template.labelHeightMm,
      });
    }
  }
  return cells;
}

export function applyCalibrationToCell(
  cell: LabelCellMm,
  calibration: Calibration = DEFAULT_CALIBRATION,
): LabelCellMm {
  const sx = calibration.scaleXPct / 100;
  const sy = calibration.scaleYPct / 100;
  return {
    ...cell,
    xMm: cell.xMm * sx + calibration.nudgeXMm,
    yFromTopMm: cell.yFromTopMm * sy + calibration.nudgeYMm,
    widthMm: cell.widthMm * sx,
    heightMm: cell.heightMm * sy,
  };
}

export function cellToPdf(cell: LabelCellMm, paper: PaperSpec): LabelCellPt {
  const xPt = mmToPt(cell.xMm);
  const widthPt = mmToPt(cell.widthMm);
  const heightPt = mmToPt(cell.heightMm);
  const yPt = paper.heightPt - mmToPt(cell.yFromTopMm + cell.heightMm);
  return {
    index: cell.index,
    col: cell.col,
    row: cell.row,
    xPt,
    yPt,
    widthPt,
    heightPt,
    centerXPt: xPt + widthPt / 2,
    centerYPt: yPt + heightPt / 2,
  };
}

export function labelCellsPt(
  template: LabelTemplate,
  calibration: Calibration = DEFAULT_CALIBRATION,
): LabelCellPt[] {
  const paper = paperOf(template);
  return labelCellsMm(template).map((cell) => cellToPdf(applyCalibrationToCell(cell, calibration), paper));
}

export function cellFitsOnSheet(cell: LabelCellMm, paper: PaperSpec, epsilonMm = 0.05): boolean {
  const right = cell.xMm + cell.widthMm;
  const bottom = cell.yFromTopMm + cell.heightMm;
  return (
    cell.xMm >= -epsilonMm &&
    cell.yFromTopMm >= -epsilonMm &&
    right <= paper.widthMm + epsilonMm &&
    bottom <= paper.heightMm + epsilonMm
  );
}

export function sheetBoundsMm(template: LabelTemplate): {
  leftMm: number;
  topMm: number;
  rightMm: number;
  bottomMm: number;
  contentWidthMm: number;
  contentHeightMm: number;
} {
  const cells = labelCellsMm(template);
  const last = cells[cells.length - 1];
  const rightMm = last.xMm + last.widthMm;
  const bottomMm = last.yFromTopMm + last.heightMm;
  return {
    leftMm: template.leftMarginMm,
    topMm: template.topMarginMm,
    rightMm,
    bottomMm,
    contentWidthMm: rightMm - template.leftMarginMm,
    contentHeightMm: bottomMm - template.topMarginMm,
  };
}

export const SAFE_AREA_MM = 2;
export const BLEED_MM = 1;
