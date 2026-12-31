import { describe, expect, it } from "vitest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { SITE_URL, absoluteUrl, publicPageMetadata } from "../src/lib/site";
import { TEMPLATES } from "../src/lib/templates";

describe("canonical site URLs", () => {
  it("builds absolute URLs on the public domain", () => {
    expect(SITE_URL).toBe("https://truesheet.stoicageorge.com");
    expect(absoluteUrl("/")).toBe("https://truesheet.stoicageorge.com/");
    expect(absoluteUrl("/templates/avery-5160")).toBe(
      "https://truesheet.stoicageorge.com/templates/avery-5160",
    );
  });

  it("lists every public page in the sitemap with absolute URLs", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://truesheet.stoicageorge.com/");
    expect(urls).toContain("https://truesheet.stoicageorge.com/templates");
    expect(urls).toContain("https://truesheet.stoicageorge.com/design");
    expect(urls).toContain("https://truesheet.stoicageorge.com/calibrate");
    expect(urls).toContain("https://truesheet.stoicageorge.com/pro");
    expect(urls).toContain("https://truesheet.stoicageorge.com/templates/avery-5160");
    for (const template of TEMPLATES) {
      expect(urls).toContain(`https://truesheet.stoicageorge.com/templates/${template.slug}`);
    }
    expect(urls.every((url) => url.startsWith("https://truesheet.stoicageorge.com/"))).toBe(true);
    expect(urls.some((url) => url.includes("/admin"))).toBe(false);
  });

  it("points robots.txt at the canonical sitemap", () => {
    expect(robots().sitemap).toBe("https://truesheet.stoicageorge.com/sitemap.xml");
  });

  it("sets a self-referencing canonical on a public page", () => {
    expect(publicPageMetadata("/templates/avery-5160").alternates?.canonical).toBe(
      "/templates/avery-5160",
    );
    expect(publicPageMetadata("/templates/avery-5160").openGraph?.url).toBe(
      "https://truesheet.stoicageorge.com/templates/avery-5160",
    );
  });

  it("gives every template a unique title, description, and official source", () => {
    const titles = TEMPLATES.map((template) => template.seoTitle);
    const descriptions = TEMPLATES.map((template) => template.seoDescription);
    expect(new Set(titles).size).toBe(TEMPLATES.length);
    expect(new Set(descriptions).size).toBe(TEMPLATES.length);
    for (const template of TEMPLATES) {
      expect(template.seoTitle).toContain(template.code);
      expect(template.seoTitle).toContain("TrueSheet");
      expect(template.sourceUrl.startsWith("https://www.avery.")).toBe(true);
      expect(template.intro.length).toBeGreaterThan(40);
    }
  });
});
