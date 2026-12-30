import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { DEFAULT_CALIBRATION } from "../src/lib/calibration";
import { DEFAULT_DESIGN } from "../src/lib/design";
import { generateCalibrationPdf } from "../src/lib/pdf/calibration-sheet";
import { FONT_PATHS, type FontBytes } from "../src/lib/pdf/fonts";
import { generateSheetPdf } from "../src/lib/pdf/sheet";
import { TEMPLATES, paperOf } from "../src/lib/templates";

async function loadFonts(): Promise<FontBytes> {
  const entries = await Promise.all(
    FONT_PATHS.map(async (fontPath) => {
      const file = path.join(process.cwd(), "public", fontPath.replace(/^\//, ""));
      return [fontPath, new Uint8Array(await readFile(file))] as const;
    }),
  );
  return Object.fromEntries(entries);
}

describe("pdf-lib output", () => {
  it("writes Letter and A4 calibration pages at the specified point sizes", async () => {
    const letter = await PDFDocument.load(await generateCalibrationPdf("letter"));
    const a4 = await PDFDocument.load(await generateCalibrationPdf("a4"));
    expect(letter.getPageCount()).toBe(1);
    expect(a4.getPageCount()).toBe(1);
    expect(letter.getPage(0).getWidth()).toBeCloseTo(612, 5);
    expect(letter.getPage(0).getHeight()).toBeCloseTo(792, 5);
    expect(a4.getPage(0).getWidth()).toBeCloseTo(595.28, 5);
    expect(a4.getPage(0).getHeight()).toBeCloseTo(841.89, 5);
  });

  it.each(TEMPLATES)("exports $code at the template paper size", async (template) => {
    const fonts = await loadFonts();
    const bytes = await generateSheetPdf({
      template,
      design: DEFAULT_DESIGN,
      calibration: DEFAULT_CALIBRATION,
      selectedCells: "all",
      fonts,
    });
    expect(bytes.byteLength).toBeGreaterThan(1000);
    const pdf = await PDFDocument.load(bytes);
    const paper = paperOf(template);
    expect(pdf.getPageCount()).toBe(1);
    expect(pdf.getPage(0).getWidth()).toBeCloseTo(paper.widthPt, 5);
    expect(pdf.getPage(0).getHeight()).toBeCloseTo(paper.heightPt, 5);
    expect(pdf.getTitle()).toContain(template.code);
  });

  it("embeds a PNG without dropping the original image stream", async () => {
    const fonts = await loadFonts();
    const png = Uint8Array.from(
      Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        "base64",
      ),
    );
    const bytes = await generateSheetPdf({
      template: TEMPLATES[3],
      design: DEFAULT_DESIGN,
      fonts,
      artwork: {
        name: "dot.png",
        kind: "png",
        mime: "image/png",
        originalBytes: png,
        embedBytes: png,
        embedFormat: "png",
        pixelWidth: 1,
        pixelHeight: 1,
        previewUrl: "",
      },
    });
    const pdf = await PDFDocument.load(bytes);
    expect(pdf.getPage(0).getWidth()).toBeCloseTo(612, 5);
    const raw = Buffer.from(bytes).toString("latin1");
    expect(raw.includes("/Image") || raw.includes("/XObject")).toBe(true);
  });
});
