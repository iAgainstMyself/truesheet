"use client";

import { useEffect, useMemo, useState } from "react";
import { CalibrationControls } from "@/components/CalibrationControls";
import { SheetPreview } from "@/components/SheetPreview";
import { artworkFromFile, refreshSvgRaster } from "@/lib/artwork";
import {
  DEFAULT_CALIBRATION,
  loadCalibration,
  saveCalibration,
  type Calibration,
} from "@/lib/calibration";
import {
  cloneDesign,
  loadStoredDesign,
  saveStoredDesign,
  type Artwork,
  type FontFamilyId,
  type FontWeightId,
  type LabelDesign,
  type TextAlignId,
  type TextLayer,
} from "@/lib/design";
import { generateCalibrationPdf } from "@/lib/pdf/calibration-sheet";
import { downloadPdf, generateSheetPdf } from "@/lib/pdf/sheet";
import { fetchFontBytes } from "@/lib/pdf/fonts";
import { getTemplate, labelCount, searchTemplates, TEMPLATES, type LabelTemplate } from "@/lib/templates";

type Props = {
  initialTemplate?: string;
};

export function DesignerApp({ initialTemplate }: Props) {
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [template, setTemplate] = useState<LabelTemplate>(TEMPLATES[0]);
  const [design, setDesign] = useState<LabelDesign>(cloneDesign());
  const [calibration, setCalibration] = useState<Calibration>(DEFAULT_CALIBRATION);
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [selectionMode, setSelectionMode] = useState<"all" | "pick">("all");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = loadStoredDesign();
    const fromQuery = getTemplate(initialTemplate);
    const fromStore = getTemplate(stored.templateId);
    const nextTemplate = fromQuery ?? fromStore ?? getTemplate("22807") ?? TEMPLATES[0];
    setTemplate(nextTemplate);
    setDesign(stored.design);
    setCalibration(loadCalibration());
    setSelected(new Set(Array.from({ length: labelCount(nextTemplate) }, (_, i) => i)));
    setReady(true);
  }, [initialTemplate]);

  useEffect(() => {
    if (!ready) return;
    saveStoredDesign(design, template.id);
  }, [design, template.id, ready]);

  useEffect(() => {
    if (!ready) return;
    saveCalibration(calibration);
  }, [calibration, ready]);

  useEffect(() => {
    setSelected(new Set(Array.from({ length: labelCount(template) }, (_, i) => i)));
    if (artwork?.kind === "svg") {
      void refreshSvgRaster(artwork, template.labelWidthMm, template.labelHeightMm).then(setArtwork);
    }
    // Refresh SVG raster when the sheet size changes; artwork identity is handled by upload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template.id]);

  const matches = useMemo(() => searchTemplates(query), [query]);
  const printCount = selectionMode === "all" ? labelCount(template) : selected.size;

  function updateLayer(id: TextLayer["id"], patch: Partial<TextLayer>) {
    setDesign((current) => ({
      ...current,
      layers: current.layers.map((layer) => (layer.id === id ? { ...layer, ...patch } : layer)),
    }));
  }

  async function onUpload(file: File | undefined) {
    if (!file) return;
    setError(null);
    try {
      const next = await artworkFromFile(file, template.labelWidthMm, template.labelHeightMm);
      setArtwork((prev) => {
        if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not read that artwork.");
    }
  }

  async function exportSheet() {
    setBusy("sheet");
    setError(null);
    setNotice(null);
    try {
      const fonts = await fetchFontBytes();
      const bytes = await generateSheetPdf({
        template,
        design,
        calibration,
        selectedCells: selectionMode === "all" ? "all" : Array.from(selected),
        fonts,
        artwork,
      });
      downloadPdf(bytes, `truesheet-${template.code.toLowerCase()}.pdf`);
      setNotice("PDF downloaded. Print at 100% / Actual Size on the matching paper. Do not use Fit to Page.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not build the PDF.");
    } finally {
      setBusy(null);
    }
  }

  async function exportCalibration() {
    setBusy("cal");
    setError(null);
    try {
      const bytes = await generateCalibrationPdf(template.paper);
      downloadPdf(bytes, `truesheet-calibration-${template.paper}.pdf`);
      setNotice("Calibration sheet downloaded. Print at 100% / Actual Size, then measure the 100 mm rulers.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not build the calibration PDF.");
    } finally {
      setBusy(null);
    }
  }

  if (!ready) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-[var(--ink-soft)]">Loading the print studio…</div>;
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] sm:px-6">
      <section className="order-1 lg:sticky lg:top-4 lg:self-start">
        <SheetPreview
          template={template}
          design={design}
          calibration={calibration}
          artwork={artwork}
          selectionMode={selectionMode}
          selected={selected}
          onToggleCell={(index) => {
            if (selectionMode !== "pick") return;
            setSelected((current) => {
              const next = new Set(current);
              if (next.has(index)) next.delete(index);
              else next.add(index);
              return next;
            });
          }}
        />
      </section>

      <section className="order-2 flex flex-col gap-5">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--rule)]">Label designer</p>
          <h1 className="serif mt-1 text-3xl">Design on {template.code}</h1>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {template.name} · {template.labelWidthMm.toFixed(2)} × {template.labelHeightMm.toFixed(2)} mm · no login, files
            stay in this browser.
          </p>
          <button
            type="button"
            className="mt-3 text-sm text-[var(--ink-soft)] underline"
            onClick={() => {
              setDesign(cloneDesign());
              setArtwork((prev) => {
                if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
                return null;
              });
              setSelectionMode("all");
              setSelected(new Set(Array.from({ length: labelCount(template) }, (_, i) => i)));
              setNotice("Design reset to the starter honey label.");
            }}
          >
            Reset label design
          </button>
        </div>

        <div className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
          <label className="flex flex-col gap-1 text-sm">
            <span>Find a sheet</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="22807, L7160, round…"
              className="rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-3 py-2"
            />
          </label>
          <div className="mt-3 flex max-h-36 flex-wrap gap-2 overflow-auto">
            {matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTemplate(item)}
                className={`rounded-full px-3 py-1 text-sm ${
                  item.id === template.id ? "bg-[var(--ink)] text-[var(--sheet)]" : "border border-[var(--rule-soft)]"
                }`}
              >
                {item.code}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
          <h2 className="serif text-lg">Artwork</h2>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">PNG and JPG embed at original resolution. SVG is placed at 300 DPI.</p>
          <input
            type="file"
            accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
            className="mt-3 block w-full text-sm"
            onChange={(event) => void onUpload(event.target.files?.[0])}
          />
          {artwork ? (
            <p className="mt-2 text-xs text-[var(--ink-soft)]">
              {artwork.name} · {artwork.pixelWidth} × {artwork.pixelHeight}px
            </p>
          ) : null}
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Fit
              <select
                value={design.image.fit}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    image: { ...current.image, fit: event.target.value as "fit" | "fill" },
                  }))
                }
                className="mt-1 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1.5"
              >
                <option value="fit">Fit</option>
                <option value="fill">Fill</option>
              </select>
            </label>
            <label className="text-sm">
              Scale {design.image.scalePct}%
              <input
                type="range"
                min={20}
                max={200}
                value={design.image.scalePct}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    image: { ...current.image, scalePct: Number(event.target.value) },
                  }))
                }
                className="mt-2 w-full"
              />
            </label>
            <label className="text-sm">
              Position X {design.image.offsetXPct}%
              <input
                type="range"
                min={-40}
                max={40}
                value={design.image.offsetXPct}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    image: { ...current.image, offsetXPct: Number(event.target.value) },
                  }))
                }
                className="mt-2 w-full"
              />
            </label>
            <label className="text-sm">
              Position Y {design.image.offsetYPct}%
              <input
                type="range"
                min={-40}
                max={40}
                value={design.image.offsetYPct}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    image: { ...current.image, offsetYPct: Number(event.target.value) },
                  }))
                }
                className="mt-2 w-full"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
          <h2 className="serif text-lg">Text layers</h2>
          <div className="mt-3 flex flex-col gap-4">
            {design.layers.map((layer) => (
              <fieldset key={layer.id} className="rounded-xl border border-[var(--rule-soft)] p-3">
                <legend className="px-1 text-sm">{layer.label}</legend>
                <textarea
                  value={layer.text}
                  onChange={(event) => updateLayer(layer.id, { text: event.target.value })}
                  rows={2}
                  className="w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1.5 text-sm"
                />
                <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  <label>
                    Font
                    <select
                      value={layer.fontFamily}
                      onChange={(event) => updateLayer(layer.id, { fontFamily: event.target.value as FontFamilyId })}
                      className="mt-1 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1"
                    >
                      <option value="baskerville">Libre Baskerville</option>
                      <option value="sourceSans">Source Sans 3</option>
                    </select>
                  </label>
                  <label>
                    Weight
                    <select
                      value={layer.fontWeight}
                      onChange={(event) => updateLayer(layer.id, { fontWeight: event.target.value as FontWeightId })}
                      className="mt-1 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1"
                    >
                      <option value="regular">Regular</option>
                      <option value="semibold">Semibold</option>
                      <option value="bold">Bold</option>
                    </select>
                  </label>
                  <label>
                    Size {layer.fontSizePt} pt
                    <input
                      type="range"
                      min={5}
                      max={22}
                      step={0.5}
                      value={layer.fontSizePt}
                      onChange={(event) => updateLayer(layer.id, { fontSizePt: Number(event.target.value) })}
                      className="mt-2 w-full"
                    />
                  </label>
                  <label>
                    Align
                    <select
                      value={layer.align}
                      onChange={(event) => updateLayer(layer.id, { align: event.target.value as TextAlignId })}
                      className="mt-1 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </label>
                  <label className="col-span-2">
                    Color
                    <input
                      type="color"
                      value={layer.color}
                      onChange={(event) => updateLayer(layer.id, { color: event.target.value })}
                      className="mt-1 h-9 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)]"
                    />
                  </label>
                </div>
              </fieldset>
            ))}
          </div>
          <div className="mt-3 grid gap-2 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={design.showSafeArea}
                onChange={(event) => setDesign((current) => ({ ...current, showSafeArea: event.target.checked }))}
              />
              Show 2 mm safe area and bleed guides
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={design.showDieCutOutline}
                onChange={(event) => setDesign((current) => ({ ...current, showDieCutOutline: event.target.checked }))}
              />
              Print die-cut outlines for plain-paper tests
            </label>
            <label>
              Vertical align
              <select
                value={design.verticalAlign}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    verticalAlign: event.target.value as "top" | "center",
                  }))
                }
                className="mt-1 w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1.5"
              >
                <option value="center">Center</option>
                <option value="top">Top</option>
              </select>
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
          <h2 className="serif text-lg">Partial sheet</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectionMode("all")}
              className={`rounded-full px-3 py-1.5 text-sm ${selectionMode === "all" ? "bg-[var(--ink)] text-[var(--sheet)]" : "border border-[var(--rule-soft)]"}`}
            >
              Print all cells
            </button>
            <button
              type="button"
              onClick={() => setSelectionMode("pick")}
              className={`rounded-full px-3 py-1.5 text-sm ${selectionMode === "pick" ? "bg-[var(--ink)] text-[var(--sheet)]" : "border border-[var(--rule-soft)]"}`}
            >
              Select specific cells
            </button>
          </div>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {selectionMode === "pick"
              ? `Click labels on the sheet to keep or skip them. ${printCount} selected.`
              : `All ${printCount} labels will print.`}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
          <h2 className="serif text-lg">Printer calibration</h2>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Nudge and scale are stored on this device and applied to the exported PDF coordinates.
          </p>
          <div className="mt-3">
            <CalibrationControls value={calibration} onChange={setCalibration} />
          </div>
          <button
            type="button"
            onClick={() => void exportCalibration()}
            disabled={busy !== null}
            className="mt-3 rounded-full border border-[var(--rule-soft)] px-4 py-2 text-sm"
          >
            {busy === "cal" ? "Building calibration…" : "Download calibration sheet"}
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => void exportSheet()}
            disabled={busy !== null || printCount === 0}
            className="rounded-full bg-[var(--rule)] px-5 py-3 text-white disabled:opacity-60"
          >
            {busy === "sheet" ? "Building PDF…" : "Export lossless PDF"}
          </button>
          {notice ? <p className="text-sm text-[var(--sage-deep)]">{notice}</p> : null}
          {error ? <p className="text-sm text-[var(--rule)]">{error}</p> : null}
        </div>
      </section>
    </div>
  );
}
