/** PDF points per millimetre. 1 in = 25.4 mm = 72 pt. */
export const MM_TO_PT = 72 / 25.4;

export const PT_TO_MM = 25.4 / 72;

export function mmToPt(mm: number): number {
  return mm * MM_TO_PT;
}

export function ptToMm(pt: number): number {
  return pt * PT_TO_MM;
}

export function roundMm(mm: number, digits = 2): number {
  const f = 10 ** digits;
  return Math.round(mm * f) / f;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function snapStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}
