import { describe, expect, it } from "vitest";
import { DEFAULT_CALIBRATION, normalizeCalibration, scaleFromMeasuredMm } from "../src/lib/calibration";
import {
  applyCalibrationToCell,
  cellFitsOnSheet,
  cellToPdf,
  labelCellsMm,
  labelCellsPt,
  sheetBoundsMm,
} from "../src/lib/geometry";
import { PAPERS, TEMPLATES, getTemplate, hGapMm, labelCount, paperOf, vGapMm } from "../src/lib/templates";
import { MM_TO_PT, mmToPt } from "../src/lib/units";

describe("unit conversion", () => {
  it("converts millimetres to PDF points with 1 mm = 72/25.4 pt", () => {
    expect(MM_TO_PT).toBeCloseTo(72 / 25.4, 12);
    expect(mmToPt(25.4)).toBeCloseTo(72, 10);
    expect(mmToPt(0)).toBe(0);
    expect(mmToPt(100)).toBeCloseTo(283.464566929, 8);
  });

  it("uses the specified PDF page sizes", () => {
    expect(PAPERS.letter.widthPt).toBe(612);
    expect(PAPERS.letter.heightPt).toBe(792);
    expect(PAPERS.a4.widthPt).toBe(595.28);
    expect(PAPERS.a4.heightPt).toBe(841.89);
    expect(mmToPt(PAPERS.letter.widthMm)).toBeCloseTo(612, 8);
    expect(mmToPt(PAPERS.letter.heightMm)).toBeCloseTo(792, 8);
  });
});

describe("verified template geometry", () => {
  it("keeps the original v1 templates and the added sheet codes", () => {
    const ids = TEMPLATES.map((t) => t.id);
    for (const id of [
      "5160",
      "5163",
      "5164",
      "22807",
      "22806",
      "22830",
      "8293",
      "22822",
      "22804",
      "L7160",
      "L7163",
      "L3416",
      "5161",
      "5162",
      "5165",
      "5167",
      "5168",
      "5195",
      "5266",
      "22805",
      "22808",
      "22820",
      "22827",
      "94102",
      "94103",
      "94513",
      "L7161",
      "L7162",
      "L7164",
      "L7165",
      "L7173",
      "L7651",
    ]) {
      expect(ids).toContain(id);
    }
    expect(ids).toHaveLength(32);
  });

  it("keeps 22806 square and 22807 round with the official 15.87 mm margins", () => {
    const square = getTemplate("22806")!;
    const round = getTemplate("avery-22807")!;
    expect(square.shape).toBe("rect");
    expect(round.shape).toBe("round");
    expect(square.topMarginMm).toBe(15.87);
    expect(square.leftMarginMm).toBe(15.87);
    expect(round.topMarginMm).toBe(15.87);
    expect(round.hPitchMm).toBe(66.67);
    expect(square.labelWidthMm).toBe(50.8);
  });

  it("uses nominal 5160 width with measured margins", () => {
    const t = getTemplate("5160")!;
    expect(t.labelWidthMm).toBe(66.68);
    expect(t.labelHeightMm).toBe(25.4);
    expect(t.leftMarginMm).toBe(4.76);
    expect(t.topMarginMm).toBe(12.7);
    expect(t.hPitchMm).toBe(69.85);
    expect(labelCount(t)).toBe(30);
  });

  it.each(TEMPLATES)("$code cells stay inside the sheet", (template) => {
    const paper = paperOf(template);
    const cells = labelCellsMm(template);
    expect(cells).toHaveLength(labelCount(template));
    for (const cell of cells) {
      expect(cellFitsOnSheet(cell, paper)).toBe(true);
    }
    const bounds = sheetBoundsMm(template);
    expect(bounds.rightMm).toBeLessThanOrEqual(paper.widthMm + 0.05);
    expect(bounds.bottomMm).toBeLessThanOrEqual(paper.heightMm + 0.05);
    expect(hGapMm(template)).toBeCloseTo(template.hPitchMm - template.labelWidthMm, 8);
    expect(vGapMm(template)).toBeCloseTo(template.vPitchMm - template.labelHeightMm, 8);
  });

  it.each([
    "5161",
    "5162",
    "5165",
    "5167",
    "5168",
    "5195",
    "5266",
    "22805",
    "22808",
    "22820",
    "22827",
    "94102",
    "94103",
    "94513",
    "L7161",
    "L7162",
    "L7164",
    "L7165",
    "L7173",
    "L7651",
  ])("%s geometry fits the page without overlaps", (id) => {
    const template = getTemplate(id)!;
    const paper = paperOf(template);
    const cells = labelCellsMm(template);
    expect(cells).toHaveLength(labelCount(template));
    expect(cells[0].xMm).toBe(template.leftMarginMm);
    expect(cells[0].yFromTopMm).toBe(template.topMarginMm);

    for (const cell of cells) {
      expect(cell.xMm).toBeGreaterThanOrEqual(template.leftMarginMm - 0.001);
      expect(cell.yFromTopMm).toBeGreaterThanOrEqual(template.topMarginMm - 0.001);
      expect(cellFitsOnSheet(cell, paper)).toBe(true);
      expect(cell.xMm + cell.widthMm).toBeLessThanOrEqual(paper.widthMm + 0.05);
      expect(cell.yFromTopMm + cell.heightMm).toBeLessThanOrEqual(paper.heightMm + 0.05);
    }

    for (let i = 0; i < cells.length; i += 1) {
      for (let j = i + 1; j < cells.length; j += 1) {
        const a = cells[i];
        const b = cells[j];
        const overlapX = Math.min(a.xMm + a.widthMm, b.xMm + b.widthMm) - Math.max(a.xMm, b.xMm);
        const overlapY =
          Math.min(a.yFromTopMm + a.heightMm, b.yFromTopMm + b.heightMm) - Math.max(a.yFromTopMm, b.yFromTopMm);
        expect(overlapX > 0.05 && overlapY > 0.05).toBe(false);
      }
    }
  });

  it("resolves officially equivalent product numbers to the same sheet", () => {
    expect(getTemplate("5260")?.id).toBe("5160");
    expect(getTemplate("18160")?.id).toBe("5160");
    expect(getTemplate("8163")?.id).toBe("5163");
    expect(getTemplate("18163")?.id).toBe("5163");
    expect(getTemplate("5261")?.id).toBe("5161");
    expect(getTemplate("5262")?.id).toBe("5162");
    expect(getTemplate("8167")?.id).toBe("5167");
  });

  it("places the first 5160 label at the measured origin", () => {
    const template = getTemplate("5160")!;
    const first = labelCellsMm(template)[0];
    const pdf = cellToPdf(first, PAPERS.letter);
    expect(first.xMm).toBe(4.76);
    expect(first.yFromTopMm).toBe(12.7);
    expect(pdf.xPt).toBeCloseTo(mmToPt(4.76), 8);
    expect(pdf.yPt).toBeCloseTo(792 - mmToPt(12.7 + 25.4), 8);
    expect(pdf.widthPt).toBeCloseTo(mmToPt(66.68), 8);
    expect(pdf.heightPt).toBeCloseTo(mmToPt(25.4), 8);
  });
});

describe("nudge and scale", () => {
  it("applies millimetre nudge and percent scale to cell coordinates", () => {
    const template = getTemplate("L7160")!;
    const cell = labelCellsMm(template)[0];
    const moved = applyCalibrationToCell(cell, {
      nudgeXMm: 1.5,
      nudgeYMm: -0.4,
      scaleXPct: 102,
      scaleYPct: 98,
    });
    expect(moved.xMm).toBeCloseTo(cell.xMm * 1.02 + 1.5, 8);
    expect(moved.yFromTopMm).toBeCloseTo(cell.yFromTopMm * 0.98 - 0.4, 8);
    expect(moved.widthMm).toBeCloseTo(cell.widthMm * 1.02, 8);
    expect(moved.heightMm).toBeCloseTo(cell.heightMm * 0.98, 8);
  });

  it("shifts PDF x by the nudge converted to points", () => {
    const template = getTemplate("5163")!;
    const base = labelCellsPt(template, DEFAULT_CALIBRATION)[0];
    const nudged = labelCellsPt(template, { ...DEFAULT_CALIBRATION, nudgeXMm: 1, nudgeYMm: 2 })[0];
    expect(nudged.xPt - base.xPt).toBeCloseTo(mmToPt(1), 8);
    expect(base.yPt - nudged.yPt).toBeCloseTo(mmToPt(2), 8);
  });

  it("clamps nudge to ±5.0 mm in 0.1 mm steps", () => {
    expect(normalizeCalibration({ nudgeXMm: 9, nudgeYMm: -8.26, scaleXPct: 100, scaleYPct: 100 })).toEqual({
      nudgeXMm: 5,
      nudgeYMm: -5,
      scaleXPct: 100,
      scaleYPct: 100,
    });
    expect(normalizeCalibration({ nudgeXMm: 0.14 }).nudgeXMm).toBe(0.1);
  });

  it("derives scale from a measured 100 mm ruler", () => {
    expect(scaleFromMeasuredMm(100)).toBe(100);
    expect(scaleFromMeasuredMm(98)).toBeCloseTo(102.0, 5);
  });
});
