import type { Metadata } from "next";

export const SITE_URL = "https://truesheet.stoicageorge.com";
export const OG_IMAGE_URL = `${SITE_URL}/og.jpg`;

export function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function publicPageMetadata(path: string, metadata: Metadata = {}): Metadata {
  const url = absoluteUrl(path);
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: path,
    },
    openGraph: {
      ...metadata.openGraph,
      url,
      images: metadata.openGraph?.images ?? [
        { url: OG_IMAGE_URL, width: 1200, height: 630, type: "image/jpeg" },
      ],
    },
  };
}
