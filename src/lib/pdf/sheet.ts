import { PDFDocument, rgb, type PDFImage, type PDFPage } from "pdf-lib";
import type { Calibration } from "../calibration";
import { DEFAULT_CALIBRATION } from "../calibration";
import type { Artwork, LabelDesign, TextLayer } from "../design";
import { hexToRgb } from "../design";
import { SAFE_AREA_MM, labelCellsPt } from "../geometry";
import { placeImage } from "../image-layout";
import type { LabelTemplate } from "../templates";
import { paperOf } from "../templates";
import { mmToPt } from "../units";
import { beginShapeClip, endShapeClip, insetBox, strokeShape, type BoxPt } from "./clip";
import { embedDesignFonts, type FontBytes, type LoadedFonts } from "./fonts";
import { alignedX, wrapText } from "./wrap";

export type SheetPdfOptions = {
  template: LabelTemplate;
  design: LabelDesign;
  calibration?: Calibration;
  selectedCells?: number[] | "all";
  fonts: FontBytes;
  artwork?: Artwork | null;
};

function selectedSet(template: LabelTemplate, selected: number[] | "all" | undefined): Set<number> {
  const count = template.cols * template.rows;
  if (!selected || selected === "all") {
    return new Set(Array.from({ length: count }, (_, i) => i));
  }
  return new Set(selected.filter((i) => i >= 0 && i < count));
}

function contentWidthFactor(shape: LabelTemplate["shape"]): number {
  if (shape === "round") return 0.68;
  if (shape === "oval") return 0.78;
  return 1;
}

async function embedArtwork(pdfDoc: PDFDocument, artwork: Artwork): Promise<PDFImage> {
  if (artwork.embedFormat === "jpg") {
    return pdfDoc.embedJpg(artwork.embedBytes);
  }
  return pdfDoc.embedPng(artwork.embedBytes);
}

function drawArtwork(
  page: PDFPage,
  image: PDFImage,
  box: BoxPt,
  design: LabelDesign,
): void {
  const placed = placeImage(
    { x: box.xPt, y: box.yPt, width: box.widthPt, height: box.heightPt },
    image.width,
    image.height,
    design.image,
  );
  page.drawImage(image, {
    x: placed.x,
    y: placed.y,
    width: placed.width,
    height: placed.height,
  });
}

function layerLines(layer: TextLayer, fonts: LoadedFonts, maxWidth: number): { text: string; width: number }[] {
  const font = fonts.get(layer.fontFamily, layer.fontWeight);
  return wrapText(layer.text, font, layer.fontSizePt, maxWidth).map((text) => ({
    text,
    width: font.widthOfTextAtSize(text, layer.fontSizePt),
  }));
}

function drawLayers(
  page: PDFPage,
  fonts: LoadedFonts,
  design: LabelDesign,
  box: BoxPt,
  shape: LabelTemplate["shape"],
  hasArtwork: boolean,
): void {
  const safe = insetBox(box, mmToPt(SAFE_AREA_MM));
  const maxWidth = safe.widthPt * contentWidthFactor(shape);
  const textX = safe.xPt + (safe.widthPt - maxWidth) / 2;
  const visible = design.layers.filter((layer) => layer.text.trim().length > 0);
  const blocks = visible.map((layer) => {
    const lines = layerLines(layer, fonts, maxWidth);
    const lineHeight = layer.fontSizePt * 1.2;
    return { layer, lines, lineHeight, height: lines.length * lineHeight };
  });
  const gap = mmToPt(0.8);
  const textHeight = blocks.reduce((sum, block) => sum + block.height, 0) + Math.max(0, blocks.length - 1) * gap;
  const artReserve = hasArtwork ? Math.min(safe.heightPt * 0.34, mmToPt(16)) : 0;
  const availableTop = safe.yPt + safe.heightPt - artReserve;
  let cursorTop: number;
  if (design.verticalAlign === "top") {
    cursorTop = availableTop;
  } else {
    cursorTop = safe.yPt + (availableTop - safe.yPt + textHeight) / 2;
  }

  for (const block of blocks) {
    const font = fonts.get(block.layer.fontFamily, block.layer.fontWeight);
    const color = hexToRgb(block.layer.color);
    for (const line of block.lines) {
      cursorTop -= block.lineHeight;
      if (line.text) {
        page.drawText(line.text, {
          x: alignedX(block.layer.align, line.width, textX, maxWidth),
          y: cursorTop + block.lineHeight * 0.22,
          size: block.layer.fontSizePt,
          font,
          color: rgb(color.r, color.g, color.b),
        });
      }
    }
    cursorTop -= gap;
  }
}

function drawLabel(
  page: PDFPage,
  template: LabelTemplate,
  design: LabelDesign,
  fonts: LoadedFonts,
  image: PDFImage | null,
  box: BoxPt,
): void {
  const bg = hexToRgb(design.background);
  beginShapeClip(page, template.shape, box);
  page.drawRectangle({
    x: box.xPt,
    y: box.yPt,
    width: box.widthPt,
    height: box.heightPt,
    color: rgb(bg.r, bg.g, bg.b),
  });
  if (image) {
    const artBox = insetBox(box, mmToPt(SAFE_AREA_MM));
    const topBand: BoxPt = {
      xPt: artBox.xPt,
      yPt: artBox.yPt + artBox.heightPt * 0.58,
      widthPt: artBox.widthPt,
      heightPt: artBox.heightPt * 0.42,
    };
    drawArtwork(page, image, design.layers.some((l) => l.text.trim()) ? topBand : artBox, design);
  }
  drawLayers(page, fonts, design, box, template.shape, Boolean(image));
  endShapeClip(page);

  if (design.showDieCutOutline) {
    strokeShape(page, template.shape, box, { r: 0.55, g: 0.5, b: 0.45 }, mmToPt(0.12));
  }
}

export async function generateSheetPdf(options: SheetPdfOptions): Promise<Uint8Array> {
  const { template, design, fonts } = options;
  const calibration = options.calibration ?? DEFAULT_CALIBRATION;
  const paper = paperOf(template);
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`TrueSheet ${template.code}`);
  pdfDoc.setAuthor("TrueSheet");
  pdfDoc.setCreator("TrueSheet");
  pdfDoc.setProducer("TrueSheet");
  const loaded = await embedDesignFonts(pdfDoc, fonts);
  const image = options.artwork ? await embedArtwork(pdfDoc, options.artwork) : null;
  const page = pdfDoc.addPage([paper.widthPt, paper.heightPt]);
  const cells = labelCellsPt(template, calibration);
  const chosen = selectedSet(template, options.selectedCells);

  for (const cell of cells) {
    if (!chosen.has(cell.index)) continue;
    drawLabel(page, template, design, loaded, image, {
      xPt: cell.xPt,
      yPt: cell.yPt,
      widthPt: cell.widthPt,
      heightPt: cell.heightPt,
    });
  }

  return pdfDoc.save({ useObjectStreams: false });
}

export function downloadPdf(bytes: Uint8Array, filename: string): void {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
