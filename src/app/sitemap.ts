import type { MetadataRoute } from "next";
import { TEMPLATES } from "@/lib/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/templates`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/design`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/calibrate`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/pro`, changeFrequency: "monthly", priority: 0.6 },
    ...TEMPLATES.map((template) => ({
      url: `${base}/templates/${template.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
