"use client";

import type { Calibration } from "@/lib/calibration";
import {
  NUDGE_MAX_MM,
  NUDGE_MIN_MM,
  NUDGE_STEP_MM,
  SCALE_MAX_PCT,
  SCALE_MIN_PCT,
  SCALE_STEP_PCT,
  normalizeCalibration,
  scaleFromMeasuredMm,
} from "@/lib/calibration";

type Props = {
  value: Calibration;
  onChange: (next: Calibration) => void;
};

function NumberField({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-[var(--ink-soft)]">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1.5"
        />
        <span className="w-8 text-xs text-[var(--ink-soft)]">{suffix}</span>
      </span>
    </label>
  );
}

export function CalibrationControls({ value, onChange }: Props) {
  const update = (patch: Partial<Calibration>) => onChange(normalizeCalibration({ ...value, ...patch }));

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <NumberField
        label="X nudge"
        value={value.nudgeXMm}
        min={NUDGE_MIN_MM}
        max={NUDGE_MAX_MM}
        step={NUDGE_STEP_MM}
        suffix="mm"
        onChange={(nudgeXMm) => update({ nudgeXMm })}
      />
      <NumberField
        label="Y nudge"
        value={value.nudgeYMm}
        min={NUDGE_MIN_MM}
        max={NUDGE_MAX_MM}
        step={NUDGE_STEP_MM}
        suffix="mm"
        onChange={(nudgeYMm) => update({ nudgeYMm })}
      />
      <NumberField
        label="X scale"
        value={value.scaleXPct}
        min={SCALE_MIN_PCT}
        max={SCALE_MAX_PCT}
        step={SCALE_STEP_PCT}
        suffix="%"
        onChange={(scaleXPct) => update({ scaleXPct })}
      />
      <NumberField
        label="Y scale"
        value={value.scaleYPct}
        min={SCALE_MIN_PCT}
        max={SCALE_MAX_PCT}
        step={SCALE_STEP_PCT}
        suffix="%"
        onChange={(scaleYPct) => update({ scaleYPct })}
      />
      <label className="flex flex-col gap-1 text-sm sm:col-span-2">
        <span className="text-[var(--ink-soft)]">Measured 100 mm line (optional)</span>
        <input
          type="number"
          min={80}
          max={120}
          step={0.1}
          placeholder="e.g. 98.0"
          className="rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-2 py-1.5"
          onBlur={(event) => {
            const measured = Number(event.target.value);
            if (!event.target.value || !Number.isFinite(measured)) return;
            const scale = scaleFromMeasuredMm(measured);
            update({ scaleXPct: scale, scaleYPct: scale });
          }}
        />
        <span className="text-xs text-[var(--ink-soft)]">
          If the printed 100 mm ruler measures short or long, TrueSheet stores the matching scale correction.
        </span>
      </label>
    </div>
  );
}
