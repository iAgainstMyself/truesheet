import Link from "next/link";
import { notFound } from "next/navigation";
import { TemplateMiniSheet } from "@/components/TemplateMiniSheet";
import { sheetBoundsMm } from "@/lib/geometry";
import { publicPageMetadata } from "@/lib/site";
import {
  TEMPLATES,
  getTemplate,
  hGapMm,
  labelCount,
  paperOf,
  relatedTemplates,
  shapeLabel,
  vGapMm,
} from "@/lib/templates";

export function generateStaticParams() {
  return TEMPLATES.map((template) => ({ slug: template.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) return { title: "Template" };
  return publicPageMetadata(`/templates/${template.slug}`, {
    title: { absolute: template.seoTitle },
    description: template.seoDescription,
  });
}

export default async function TemplateLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();
  const paper = paperOf(template);
  const bounds = sheetBoundsMm(template);
  const related = relatedTemplates(template);

  const rows = [
    ["Paper", `${paper.name} · ${paper.widthMm} × ${paper.heightMm} mm`],
    ["Shape", shapeLabel(template.shape)],
    ["Grid", `${template.cols} columns × ${template.rows} rows · ${labelCount(template)} labels`],
    ["Label size", `${template.labelWidthMm.toFixed(2)} × ${template.labelHeightMm.toFixed(2)} mm`],
    ["Left margin", `${template.leftMarginMm.toFixed(2)} mm`],
    ["Top margin", `${template.topMarginMm.toFixed(2)} mm`],
    ["Horizontal pitch / gap", `${template.hPitchMm.toFixed(2)} mm / ${hGapMm(template).toFixed(2)} mm`],
    ["Vertical pitch / gap", `${template.vPitchMm.toFixed(2)} mm / ${vGapMm(template).toFixed(2)} mm`],
    ["Content bounds", `right ${bounds.rightMm.toFixed(2)} mm · bottom ${bounds.bottomMm.toFixed(2)} mm`],
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[280px_1fr] sm:px-6">
      <div className="self-start rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
        <TemplateMiniSheet template={template} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--rule)]">
          Compatible with Avery® {template.code}
          {template.aliases.length ? ` · also ${template.aliases.join(", ")}` : ""}
        </p>
        <h1 className="serif mt-2 text-4xl">
          Avery {template.code} {template.name}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--ink-soft)]">{template.intro}</p>
        <p className="mt-3 max-w-2xl text-sm text-[var(--ink-soft)]">
          These figures are the verified official millimetre measurements used by TrueSheet.
          {template.aliases.length
            ? ` Compatible product numbers confirmed on the Avery template page: ${template.aliases.join(", ")}.`
            : ""}
        </p>
        <table className="mt-6 w-full border-collapse text-sm">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-[var(--rule-soft)]">
                <th className="py-2 pr-4 text-left font-medium text-[var(--ink-soft)]">{label}</th>
                <td className="py-2">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4 text-sm leading-6 text-[var(--ink-soft)]">
          <p className="font-medium text-[var(--ink)]">Plain-paper alignment test</p>
          <p className="mt-2">
            Print a calibration page and a die-cut outline proof at 100% / Actual Size on {paper.name}. Hold the proof
            against a real {template.code} sheet. If the printer shifts the page, store an X/Y nudge before the sticky
            run.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/design?template=${template.slug}`}
            className="btn-ink rounded-full px-5 py-2.5 no-underline"
          >
            Design on This Sheet
          </Link>
          <Link href="/templates" className="rounded-full border border-[var(--rule-soft)] px-5 py-2.5 no-underline">
            All templates
          </Link>
        </div>
        <section className="mt-8">
          <h2 className="serif text-2xl">Related templates</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/templates/${item.slug}`}>
                  Avery {item.code} · {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-6 text-xs text-[var(--ink-soft)]">
          Geometry source:{" "}
          <a href={template.sourceUrl} rel="noreferrer">
            {template.sourceUrl}
          </a>
          . TrueSheet is not affiliated with Avery Products Corporation. Avery is a trademark of its owner.
        </p>
      </div>
    </div>
  );
}
