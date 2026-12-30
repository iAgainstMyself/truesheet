"use client";

import { useEffect, useState } from "react";
import { CalibrationControls } from "@/components/CalibrationControls";
import {
  DEFAULT_CALIBRATION,
  loadCalibration,
  saveCalibration,
  type Calibration,
} from "@/lib/calibration";
import { downloadPdf } from "@/lib/pdf/sheet";
import { generateCalibrationPdf } from "@/lib/pdf/calibration-sheet";
import type { PaperId } from "@/lib/templates";

export function CalibrateClient() {
  const [paper, setPaper] = useState<PaperId>("letter");
  const [calibration, setCalibration] = useState<Calibration>(DEFAULT_CALIBRATION);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setCalibration(loadCalibration());
  }, []);

  useEffect(() => {
    saveCalibration(calibration);
  }, [calibration]);

  async function download() {
    setBusy(true);
    try {
      const bytes = await generateCalibrationPdf(paper);
      downloadPdf(bytes, `truesheet-calibration-${paper}.pdf`);
      setNotice("Calibration PDF downloaded. Print at 100% / Actual Size.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
        <h2 className="serif text-2xl">1-page calibration PDF</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">
          The sheet matches the active paper size and includes a 100 mm horizontal ruler, a 100 mm vertical ruler,
          corner and center crosshairs, a 100 mm square, and Actual Size instructions.
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setPaper("letter")}
            className={`rounded-full px-3 py-1.5 text-sm ${paper === "letter" ? "bg-[var(--ink)] text-[var(--sheet)]" : "border border-[var(--rule-soft)]"}`}
          >
            US Letter
          </button>
          <button
            type="button"
            onClick={() => setPaper("a4")}
            className={`rounded-full px-3 py-1.5 text-sm ${paper === "a4" ? "bg-[var(--ink)] text-[var(--sheet)]" : "border border-[var(--rule-soft)]"}`}
          >
            A4
          </button>
        </div>
        <button
          type="button"
          onClick={() => void download()}
          disabled={busy}
          className="mt-4 rounded-full bg-[var(--rule)] px-4 py-2 text-sm text-white"
        >
          {busy ? "Building…" : "Download calibration sheet"}
        </button>
        {notice ? <p className="mt-3 text-sm text-[var(--sage-deep)]">{notice}</p> : null}
      </section>
      <section className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
        <h2 className="serif text-2xl">Nudge and scale</h2>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Values persist in this browser and are applied to every exported label PDF.
        </p>
        <div className="mt-4">
          <CalibrationControls value={calibration} onChange={setCalibration} />
        </div>
      </section>
    </div>
  );
}
