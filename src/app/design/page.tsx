import { DesignerApp } from "@/components/DesignerApp";

export const metadata = {
  title: "Designer",
  description: "Design a print-accurate label sheet and export a lossless PDF.",
};

export default async function DesignPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const params = await searchParams;
  return <DesignerApp initialTemplate={params.template} />;
}
