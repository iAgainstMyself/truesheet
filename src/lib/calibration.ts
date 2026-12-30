import { clamp, snapStep } from "./units";

export type Calibration = {
  nudgeXMm: number;
  nudgeYMm: number;
  scaleXPct: number;
  scaleYPct: number;
};

export const CALIBRATION_STORAGE_KEY = "truesheet.calibration.v1";

export const DEFAULT_CALIBRATION: Calibration = {
  nudgeXMm: 0,
  nudgeYMm: 0,
  scaleXPct: 100,
  scaleYPct: 100,
};

export const NUDGE_MIN_MM = -5;
export const NUDGE_MAX_MM = 5;
export const NUDGE_STEP_MM = 0.1;
export const SCALE_MIN_PCT = 90;
export const SCALE_MAX_PCT = 110;
export const SCALE_STEP_PCT = 0.1;

export function normalizeCalibration(input: Partial<Calibration> | null | undefined): Calibration {
  const nudgeXMm = snapStep(clamp(Number(input?.nudgeXMm ?? 0), NUDGE_MIN_MM, NUDGE_MAX_MM), NUDGE_STEP_MM);
  const nudgeYMm = snapStep(clamp(Number(input?.nudgeYMm ?? 0), NUDGE_MIN_MM, NUDGE_MAX_MM), NUDGE_STEP_MM);
  const scaleXPct = snapStep(clamp(Number(input?.scaleXPct ?? 100), SCALE_MIN_PCT, SCALE_MAX_PCT), SCALE_STEP_PCT);
  const scaleYPct = snapStep(clamp(Number(input?.scaleYPct ?? 100), SCALE_MIN_PCT, SCALE_MAX_PCT), SCALE_STEP_PCT);
  return {
    nudgeXMm: Number(nudgeXMm.toFixed(1)),
    nudgeYMm: Number(nudgeYMm.toFixed(1)),
    scaleXPct: Number(scaleXPct.toFixed(1)),
    scaleYPct: Number(scaleYPct.toFixed(1)),
  };
}

/** If a 100 mm ruler printed at `measuredMm`, the scale that restores 100 mm. */
export function scaleFromMeasuredMm(measuredMm: number): number {
  if (!Number.isFinite(measuredMm) || measuredMm <= 0) return 100;
  return normalizeCalibration({ scaleXPct: (100 / measuredMm) * 100 }).scaleXPct;
}

export function loadCalibration(): Calibration {
  if (typeof window === "undefined") return DEFAULT_CALIBRATION;
  try {
    const raw = window.localStorage.getItem(CALIBRATION_STORAGE_KEY);
    if (!raw) return DEFAULT_CALIBRATION;
    return normalizeCalibration(JSON.parse(raw) as Partial<Calibration>);
  } catch {
    return DEFAULT_CALIBRATION;
  }
}

export function saveCalibration(calibration: Calibration): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CALIBRATION_STORAGE_KEY, JSON.stringify(normalizeCalibration(calibration)));
}
