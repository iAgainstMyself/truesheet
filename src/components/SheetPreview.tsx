"use client";

import type { Artwork, LabelDesign } from "@/lib/design";
import { BLEED_MM, SAFE_AREA_MM, applyCalibrationToCell, labelCellsMm } from "@/lib/geometry";
import type { Calibration } from "@/lib/calibration";
import type { LabelTemplate } from "@/lib/templates";
import { paperOf } from "@/lib/templates";

type Props = {
  template: LabelTemplate;
  design: LabelDesign;
  calibration: Calibration;
  artwork: Artwork | null;
  selectionMode: "all" | "pick";
  selected: Set<number>;
  onToggleCell?: (index: number) => void;
};

function shapeRadius(shape: LabelTemplate["shape"]): string | number {
  return shape === "rect" ? 2 : "50%";
}

export function SheetPreview({
  template,
  design,
  calibration,
  artwork,
  selectionMode,
  selected,
  onToggleCell,
}: Props) {
  const paper = paperOf(template);
  const cells = labelCellsMm(template).map((cell) => applyCalibrationToCell(cell, calibration));

  return (
    <div className="w-full">
      <div
        className="relative mx-auto w-full max-w-[520px] bg-[var(--sheet)] sheet-shadow [container-type:inline-size]"
        style={{ aspectRatio: `${paper.widthMm} / ${paper.heightMm}` }}
      >
        {cells.map((cell) => {
          const active = selectionMode === "all" || selected.has(cell.index);
          return (
            <button
              key={cell.index}
              type="button"
              onClick={() => onToggleCell?.(cell.index)}
              className="absolute overflow-hidden p-0 text-left"
              style={{
                left: `${(cell.xMm / paper.widthMm) * 100}%`,
                top: `${(cell.yFromTopMm / paper.heightMm) * 100}%`,
                width: `${(cell.widthMm / paper.widthMm) * 100}%`,
                height: `${(cell.heightMm / paper.heightMm) * 100}%`,
                borderRadius: shapeRadius(template.shape),
                background: design.background,
                opacity: active ? 1 : 0.28,
                border: design.showDieCutOutline ? "0.6px solid rgba(92,81,72,0.7)" : "0.6px solid rgba(36,28,20,0.18)",
                cursor: selectionMode === "pick" ? "pointer" : "default",
              }}
              aria-pressed={active}
              aria-label={`Label ${cell.index + 1}${active ? ", printing" : ", skipped"}`}
            >
              <div className="relative flex h-full flex-col px-[8%] py-[8%]">
                {artwork ? (
                  <div className="relative mb-[4%] h-[38%] w-full shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artwork.previewUrl}
                      alt=""
                      className="pointer-events-none absolute"
                      style={{
                        objectFit: design.image.fit === "fill" ? "cover" : "contain",
                        width: `${design.image.scalePct}%`,
                        height: `${design.image.scalePct}%`,
                        left: `${50 + design.image.offsetXPct}%`,
                        top: `${50 + design.image.offsetYPct}%`,
                        transform: "translate(-50%, -50%)",
                        maxWidth: "none",
                      }}
                    />
                  </div>
                ) : null}
                <div
                  className="relative flex min-h-0 flex-1 flex-col"
                  style={{
                    textAlign: design.layers[0]?.align ?? "center",
                    justifyContent: design.verticalAlign === "top" ? "flex-start" : "center",
                  }}
                >
                  {design.layers.map((layer) =>
                    layer.text.trim() ? (
                      <div
                        key={layer.id}
                        style={{
                          color: layer.color,
                          fontFamily:
                            layer.fontFamily === "baskerville"
                              ? "var(--font-serif), serif"
                              : "var(--font-sans), sans-serif",
                          fontWeight: layer.fontWeight === "regular" ? 400 : layer.fontWeight === "semibold" ? 600 : 700,
                          fontSize: `clamp(7px, ${Math.max(1.6, layer.fontSizePt * 0.22)}cqw, ${Math.max(9, layer.fontSizePt * 0.95)}px)`,
                          lineHeight: 1.15,
                          textAlign: layer.align,
                        }}
                      >
                        {layer.text}
                      </div>
                    ) : null,
                  )}
                </div>
              </div>
              {design.showSafeArea ? (
                <span
                  className="pointer-events-none absolute border border-dashed border-[rgba(61,92,74,0.7)]"
                  style={{
                    inset: `${(SAFE_AREA_MM / cell.widthMm) * 100}% ${(SAFE_AREA_MM / cell.widthMm) * 100}%`,
                    borderRadius: shapeRadius(template.shape),
                  }}
                />
              ) : null}
              {design.showSafeArea && template.shape === "rect" ? (
                <span
                  className="pointer-events-none absolute border border-[rgba(178,58,47,0.35)]"
                  style={{
                    inset: `-${(BLEED_MM / cell.widthMm) * 100}%`,
                  }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-xs text-[var(--ink-soft)]">
        {paper.name} · {paper.widthMm} × {paper.heightMm} mm · {template.cols} × {template.rows} · {template.code}
      </p>
    </div>
  );
}
