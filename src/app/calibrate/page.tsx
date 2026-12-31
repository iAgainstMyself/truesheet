import { CalibrateClient } from "@/components/CalibrateClient";
import { publicPageMetadata } from "@/lib/site";

export const metadata = publicPageMetadata("/calibrate", {
  title: "Printer calibration",
  description: "Print a 100 mm calibration sheet and store millimetre nudge and scale correction.",
});

export default function CalibratePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--rule)]">Printer proof</p>
      <h1 className="serif mt-2 text-4xl">Calibrate once, then print the real sheet.</h1>
      <p className="mt-3 max-w-2xl text-[var(--ink-soft)]">
        Home printers often scale or shift a page even when the label geometry is correct. Measure the rulers, store the
        correction, and TrueSheet applies it to the PDF coordinates.
      </p>
      <CalibrateClient />
    </div>
  );
}
