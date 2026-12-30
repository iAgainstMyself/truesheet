import fontkit from "@pdf-lib/fontkit";
import type { PDFDocument, PDFFont } from "pdf-lib";
import type { FontFamilyId, FontWeightId } from "../design";
import { fontFileFor } from "../design";

export type FontBytes = Record<string, Uint8Array>;

export type LoadedFonts = {
  get(family: FontFamilyId, weight: FontWeightId): PDFFont;
};

const FONT_PATHS = [
  "/fonts/LibreBaskerville-Regular.ttf",
  "/fonts/LibreBaskerville-Bold.ttf",
  "/fonts/SourceSans3-Regular.ttf",
  "/fonts/SourceSans3-Semibold.ttf",
  "/fonts/SourceSans3-Bold.ttf",
];

export async function fetchFontBytes(): Promise<FontBytes> {
  const entries = await Promise.all(
    FONT_PATHS.map(async (path) => {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Could not load font ${path}`);
      }
      return [path, new Uint8Array(await response.arrayBuffer())] as const;
    }),
  );
  return Object.fromEntries(entries);
}

export async function embedDesignFonts(pdfDoc: PDFDocument, bytes: FontBytes): Promise<LoadedFonts> {
  pdfDoc.registerFontkit(fontkit);
  const cache = new Map<string, PDFFont>();
  for (const path of FONT_PATHS) {
    const data = bytes[path];
    if (!data) throw new Error(`Missing font bytes for ${path}`);
    cache.set(path, await pdfDoc.embedFont(data, { subset: true }));
  }
  return {
    get(family, weight) {
      const path = fontFileFor(family, weight);
      const font = cache.get(path);
      if (!font) throw new Error(`Font not embedded: ${path}`);
      return font;
    },
  };
}

export { FONT_PATHS };
