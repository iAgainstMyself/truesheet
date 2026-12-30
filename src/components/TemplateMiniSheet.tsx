import { labelCellsMm } from "@/lib/geometry";
import type { LabelTemplate } from "@/lib/templates";
import { paperOf } from "@/lib/templates";

export function TemplateMiniSheet({ template }: { template: LabelTemplate }) {
  const paper = paperOf(template);
  const cells = labelCellsMm(template);
  return (
    <div
      className="relative mx-auto w-full max-w-[180px] bg-[var(--sheet)] sheet-shadow"
      style={{ aspectRatio: `${paper.widthMm} / ${paper.heightMm}` }}
      aria-hidden
    >
      {cells.map((cell) => (
        <div
          key={cell.index}
          className="absolute border border-[rgba(36,28,20,0.28)] bg-[rgba(243,234,220,0.7)]"
          style={{
            left: `${(cell.xMm / paper.widthMm) * 100}%`,
            top: `${(cell.yFromTopMm / paper.heightMm) * 100}%`,
            width: `${(cell.widthMm / paper.widthMm) * 100}%`,
            height: `${(cell.heightMm / paper.heightMm) * 100}%`,
            borderRadius: template.shape === "rect" ? 1 : "50%",
          }}
        />
      ))}
    </div>
  );
}
