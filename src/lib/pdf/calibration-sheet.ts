import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import type { PaperId } from "../templates";
import { PAPERS } from "../templates";
import { mmToPt } from "../units";

function drawCrosshair(
  page: ReturnType<PDFDocument["addPage"]>,
  x: number,
  y: number,
  sizeMm = 6,
): void {
  const arm = mmToPt(sizeMm);
  const color = rgb(0.7, 0.18, 0.14);
  page.drawLine({ start: { x: x - arm, y }, end: { x: x + arm, y }, thickness: 0.6, color });
  page.drawLine({ start: { x, y: y - arm }, end: { x, y: y + arm }, thickness: 0.6, color });
  page.drawCircle({ x, y, size: mmToPt(1.1), borderColor: color, borderWidth: 0.6 });
}

function drawRuler(
  page: ReturnType<PDFDocument["addPage"]>,
  originX: number,
  originY: number,
  axis: "h" | "v",
): void {
  const length = mmToPt(100);
  const ink = rgb(0.14, 0.11, 0.08);
  const accent = rgb(0.7, 0.18, 0.14);
  if (axis === "h") {
    page.drawLine({
      start: { x: originX, y: originY },
      end: { x: originX + length, y: originY },
      thickness: 1.1,
      color: ink,
    });
  } else {
    page.drawLine({
      start: { x: originX, y: originY },
      end: { x: originX, y: originY + length },
      thickness: 1.1,
      color: ink,
    });
  }
  for (let mm = 0; mm <= 100; mm += 1) {
    const major = mm % 10 === 0;
    const mid = mm % 5 === 0;
    const tick = mmToPt(major ? 4.2 : mid ? 2.8 : 1.6);
    const at = mmToPt(mm);
    if (axis === "h") {
      page.drawLine({
        start: { x: originX + at, y: originY },
        end: { x: originX + at, y: originY + tick },
        thickness: major ? 0.9 : 0.45,
        color: major ? accent : ink,
      });
    } else {
      page.drawLine({
        start: { x: originX, y: originY + at },
        end: { x: originX + tick, y: originY + at },
        thickness: major ? 0.9 : 0.45,
        color: major ? accent : ink,
      });
    }
  }
}

export async function generateCalibrationPdf(paperId: PaperId): Promise<Uint8Array> {
  const paper = PAPERS[paperId];
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`TrueSheet calibration — ${paper.name}`);
  pdfDoc.setAuthor("TrueSheet");
  pdfDoc.setCreator("TrueSheet");
  const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const page = pdfDoc.addPage([paper.widthPt, paper.heightPt]);
  const ink = rgb(0.14, 0.11, 0.08);
  const muted = rgb(0.35, 0.3, 0.26);

  const margin = mmToPt(16);
  page.drawText("TrueSheet printer calibration", {
    x: margin,
    y: paper.heightPt - mmToPt(18),
    size: 16,
    font: fontBold,
    color: ink,
  });
  page.drawText(`${paper.name}  |  ${paper.widthMm} x ${paper.heightMm} mm  |  Print at 100% / Actual Size`, {
    x: margin,
    y: paper.heightPt - mmToPt(25),
    size: 10,
    font,
    color: muted,
  });

  const instructions = [
    "1. Print this page at 100% / Actual Size. Turn off Fit to Page, Shrink to Fit, and borderless scaling.",
    "2. Use a millimetre ruler. The long ticks should measure exactly 100 mm horizontally and 100 mm vertically.",
    "3. If a 100 mm line measures M mm, set scale correction to (100 / M) x 100%. Example: 98 mm = 102.0%.",
    "4. If the whole page is shifted, enter an X/Y nudge in millimetres. Positive X moves right; positive Y moves down.",
    "5. Hold a plain-paper test print against a real label sheet, or print die-cut outlines, before the final run.",
  ];
  instructions.forEach((line, i) => {
    page.drawText(line, {
      x: margin,
      y: paper.heightPt - mmToPt(34 + i * 6),
      size: 8.5,
      font: sans,
      color: ink,
    });
  });

  const rulerX = mmToPt(36);
  const rulerY = mmToPt(paperId === "letter" ? 148 : 158);
  drawRuler(page, rulerX, rulerY, "h");
  page.drawText("100 mm horizontal", {
    x: rulerX,
    y: rulerY - mmToPt(7),
    size: 9,
    font,
    color: ink,
  });
  page.drawText("0", { x: rulerX - 2, y: rulerY + mmToPt(5.2), size: 7, font: sans, color: muted });
  page.drawText("50", { x: rulerX + mmToPt(50) - 6, y: rulerY + mmToPt(5.2), size: 7, font: sans, color: muted });
  page.drawText("100", { x: rulerX + mmToPt(100) - 8, y: rulerY + mmToPt(5.2), size: 7, font: sans, color: muted });

  const vX = mmToPt(18);
  const vY = mmToPt(28);
  drawRuler(page, vX, vY, "v");
  page.drawText("100 mm vertical", {
    x: vX + mmToPt(7),
    y: vY + mmToPt(48),
    size: 9,
    font,
    color: ink,
  });

  const inset = mmToPt(12);
  drawCrosshair(page, inset, inset);
  drawCrosshair(page, paper.widthPt - inset, inset);
  drawCrosshair(page, inset, paper.heightPt - inset);
  drawCrosshair(page, paper.widthPt - inset, paper.heightPt - inset);
  drawCrosshair(page, paper.widthPt / 2, paper.heightPt / 2, 8);

  page.drawRectangle({
    x: mmToPt(88),
    y: mmToPt(28),
    width: mmToPt(100),
    height: mmToPt(100),
    borderColor: rgb(0.7, 0.18, 0.14),
    borderWidth: 0.8,
  });
  page.drawText("100 mm x 100 mm square", {
    x: mmToPt(96),
    y: mmToPt(74),
    size: 10,
    font,
    color: ink,
  });
  page.drawText("Each side must measure 100 mm.", {
    x: mmToPt(96),
    y: mmToPt(68),
    size: 8,
    font: sans,
    color: muted,
  });

  page.drawText("TrueSheet  |  compatible with Avery sheet codes  |  not affiliated with Avery Products Corporation", {
    x: margin,
    y: mmToPt(8),
    size: 7,
    font: sans,
    color: muted,
  });

  return pdfDoc.save({ useObjectStreams: false });
}
