import Link from "next/link";
import { TemplateCard } from "@/components/TemplateCard";
import { WaitlistForm } from "@/components/WaitlistForm";
import { publicPageMetadata } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

export const metadata = publicPageMetadata("/");

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--rule)]">Print studio for small makers</p>
          <h1 className="serif mt-3 text-4xl leading-tight sm:text-5xl">
            Label sheets that land on the die-cut, not beside it.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[var(--ink-soft)]">
            TrueSheet builds Avery-compatible US Letter and A4 PDFs from verified millimetre geometry. Calibrate once,
            nudge in tenths of a millimetre, and export a lossless sheet with no watermark and no account.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/design?template=avery-22807" className="btn-ink rounded-full px-5 py-2.5 no-underline">
              Design a 2 in round sheet
            </Link>
            <Link href="/calibrate" className="rounded-full border border-[var(--rule-soft)] px-5 py-2.5 no-underline">
              Print a calibration page
            </Link>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--card)] p-3">
              <dt className="text-[var(--ink-soft)]">Templates</dt>
              <dd className="serif text-2xl">{TEMPLATES.length}</dd>
            </div>
            <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--card)] p-3">
              <dt className="text-[var(--ink-soft)]">Nudge</dt>
              <dd className="serif text-2xl">0.1 mm</dd>
            </div>
            <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--card)] p-3">
              <dt className="text-[var(--ink-soft)]">Export</dt>
              <dd className="serif text-2xl">Vector</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-3xl border border-[var(--rule-soft)] bg-[var(--card)] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">Why the numbers matter</p>
          <p className="serif mt-3 text-2xl">22806 is a square. 22807 is a round.</p>
          <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">
            Both sheets share a 15.87 mm top and left margin and a 66.67 mm horizontal pitch. TrueSheet stores those
            official measurements once and uses them for the preview, the landing pages, and the PDF.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>US Letter page: 612 × 792 pt</li>
            <li>A4 page: 595.28 × 841.89 pt</li>
            <li>1 mm = 72 / 25.4 pt</li>
          </ul>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="serif text-3xl">{TEMPLATES.length} verified sheets</h2>
            <p className="mt-2 text-[var(--ink-soft)]">US Letter and EU A4, generated from the same geometry table.</p>
          </div>
          <Link href="/templates" className="text-sm">
            Open the template index
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Design in the browser",
            body: "Upload a PNG, JPG, or SVG mark, set four text layers, and keep a 2 mm safe area inside the cut.",
          },
          {
            title: "Prove the printer",
            body: "Print a 100 mm ruler page at Actual Size, then store X/Y nudge and scale correction on this device.",
          },
          {
            title: "Reuse a partial sheet",
            body: "Print every cell, or click the labels that are still unused on a sheet you already started.",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
            <h3 className="serif text-xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-16 rounded-3xl border border-[var(--rule-soft)] bg-[var(--card)] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--rule)]">TrueSheet Pro · $19 one-time</p>
        <h2 className="serif mt-2 text-3xl">CSV batch merge is next.</h2>
        <p className="mt-3 max-w-2xl text-[var(--ink-soft)]">
          Early access covers multi-flavor ingredient runs, saved product recipes, a custom millimetre grid, and per-row
          QR codes and barcodes. Join the waitlist — the free designer stays free.
        </p>
        <div className="mt-5">
          <WaitlistForm />
        </div>
      </section>
    </div>
  );
}
