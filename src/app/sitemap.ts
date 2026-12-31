import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/templates"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/design"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/calibrate"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/pro"), changeFrequency: "monthly", priority: 0.6 },
    ...TEMPLATES.map((template) => ({
      url: absoluteUrl(`/templates/${template.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
