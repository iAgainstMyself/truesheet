import { DesignerApp } from "@/components/DesignerApp";
import { publicPageMetadata } from "@/lib/site";

export const metadata = publicPageMetadata("/design", {
  title: "Designer",
  description: "Design a print-accurate label sheet and export a lossless PDF.",
});

export default async function DesignPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const params = await searchParams;
  return <DesignerApp initialTemplate={params.template} />;
}
