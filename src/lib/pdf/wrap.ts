import type { PDFFont } from "pdf-lib";

export function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const paragraphs = text.replace(/\r\n/g, "\n").split("\n");
  const lines: string[] = [];
  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const next = `${current} ${words[i]}`;
      if (font.widthOfTextAtSize(next, size) <= maxWidth) {
        current = next;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

export function alignedX(
  align: "left" | "center" | "right",
  textWidth: number,
  boxX: number,
  boxWidth: number,
): number {
  if (align === "left") return boxX;
  if (align === "right") return boxX + boxWidth - textWidth;
  return boxX + (boxWidth - textWidth) / 2;
}
