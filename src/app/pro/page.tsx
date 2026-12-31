import { WaitlistForm } from "@/components/WaitlistForm";
import { publicPageMetadata } from "@/lib/site";

export const metadata = publicPageMetadata("/pro", {
  title: "TrueSheet Pro early access",
  description: "Join the TrueSheet Pro waitlist for CSV batch merge, saved recipes, custom grids, QR codes, and barcodes.",
});

const features = [
  {
    title: "CSV batch merge",
    body: "Turn a flavor, ingredient, and batch-date list into one sheet run without redesigning each label.",
  },
  {
    title: "Saved product recipes",
    body: "Keep honey, soap, candle, and jam layouts on this device and export them as JSON.",
  },
  {
    title: "Custom millimetre grid",
    body: "Enter your own sheet size, pitch, and margins when a stock code is not on the bench.",
  },
  {
    title: "Per-row QR and barcodes",
    body: "Print a scannable code on every label from the same CSV row as the product name.",
  },
];

export default function ProPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--rule)]">Early access</p>
      <h1 className="serif mt-2 text-4xl">TrueSheet Pro · $19 one-time</h1>
      <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">
        The free designer already exports lossless sheets for every verified template. Pro is for makers who print a different
        flavor, ingredient list, or batch code on every label.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
            <h2 className="serif text-xl">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{feature.body}</p>
          </article>
        ))}
      </div>
      <section className="mt-10 rounded-3xl border border-[var(--rule-soft)] bg-[var(--card)] p-6">
        <h2 className="serif text-2xl">Join the waitlist</h2>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Leave an email and we will write when early access opens. No payment is taken today.
        </p>
        <div className="mt-4">
          <WaitlistForm />
        </div>
      </section>
    </div>
  );
}
