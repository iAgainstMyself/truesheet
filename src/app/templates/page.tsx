import { TemplateCard } from "@/components/TemplateCard";
import { publicPageMetadata } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

export const metadata = publicPageMetadata("/templates", {
  title: "Label sheet templates",
  description: "Verified Avery-compatible US Letter and A4 label sheet dimensions in millimetres.",
});

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="serif text-4xl">Template index</h1>
      <p className="mt-3 max-w-2xl text-[var(--ink-soft)]">
        Each page lists the official millimetre geometry used by the designer and the PDF exporter. Compatible with
        Avery® sheet codes; TrueSheet is not affiliated with Avery.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
