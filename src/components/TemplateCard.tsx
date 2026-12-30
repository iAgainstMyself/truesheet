import Link from "next/link";
import { TemplateMiniSheet } from "@/components/TemplateMiniSheet";
import { hGapMm, labelCount, paperOf, shapeLabel, vGapMm, type LabelTemplate } from "@/lib/templates";

export function TemplateCard({ template }: { template: LabelTemplate }) {
  const paper = paperOf(template);
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-4">
      <TemplateMiniSheet template={template} />
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--rule)]">
          {paper.name} · {template.code}
        </p>
        <h3 className="serif mt-1 text-xl">{template.name}</h3>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{template.use}</p>
      </div>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-[var(--ink-soft)]">
        <div>
          <dt className="uppercase tracking-wide">Grid</dt>
          <dd className="text-[var(--ink)]">
            {template.cols} × {template.rows} · {labelCount(template)} labels
          </dd>
        </div>
        <div>
          <dt className="uppercase tracking-wide">Shape</dt>
          <dd className="text-[var(--ink)]">{shapeLabel(template.shape)}</dd>
        </div>
        <div>
          <dt className="uppercase tracking-wide">Label</dt>
          <dd className="text-[var(--ink)]">
            {template.labelWidthMm.toFixed(2)} × {template.labelHeightMm.toFixed(2)} mm
          </dd>
        </div>
        <div>
          <dt className="uppercase tracking-wide">Pitch</dt>
          <dd className="text-[var(--ink)]">
            {template.hPitchMm.toFixed(2)} / {template.vPitchMm.toFixed(2)} mm
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="uppercase tracking-wide">Gaps</dt>
          <dd className="text-[var(--ink)]">
            H {hGapMm(template).toFixed(2)} mm · V {vGapMm(template).toFixed(2)} mm
          </dd>
        </div>
      </dl>
      <div className="mt-auto flex flex-wrap gap-2">
        <Link
          href={`/design?template=${template.slug}`}
          className="btn-ink rounded-full px-3 py-1.5 text-sm no-underline"
        >
          Design on This Sheet
        </Link>
        <Link href={`/templates/${template.slug}`} className="rounded-full border border-[var(--rule-soft)] px-3 py-1.5 text-sm no-underline">
          Dimensions
        </Link>
      </div>
    </article>
  );
}
