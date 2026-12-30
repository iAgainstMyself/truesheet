export type PaperId = "letter" | "a4";
export type LabelShape = "rect" | "round" | "oval";
export type Region = "US" | "EU";

export type PaperSpec = {
  id: PaperId;
  name: string;
  widthMm: number;
  heightMm: number;
  widthPt: number;
  heightPt: number;
};

export const PAPERS: Record<PaperId, PaperSpec> = {
  letter: {
    id: "letter",
    name: "US Letter",
    widthMm: 215.9,
    heightMm: 279.4,
    widthPt: 612,
    heightPt: 792,
  },
  a4: {
    id: "a4",
    name: "A4",
    widthMm: 210,
    heightMm: 297,
    widthPt: 595.28,
    heightPt: 841.89,
  },
};

export type LabelTemplate = {
  id: string;
  slug: string;
  code: string;
  aliases: string[];
  name: string;
  use: string;
  region: Region;
  paper: PaperId;
  shape: LabelShape;
  cols: number;
  rows: number;
  labelWidthMm: number;
  labelHeightMm: number;
  leftMarginMm: number;
  topMarginMm: number;
  hPitchMm: number;
  vPitchMm: number;
};

/**
 * Verified v1 sheet geometry, in millimetres.
 * US values measured from Avery US template PDFs; EU values from Avery UK Word templates.
 * 5160 uses the nominal 66.68 mm width with the measured margins and pitch.
 */
export const TEMPLATES: LabelTemplate[] = [
  {
    id: "5160",
    slug: "avery-5160",
    code: "5160",
    aliases: ["8160"],
    name: "Address / small product",
    use: "Address labels, sample jars, and small product stickers",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 3,
    rows: 10,
    labelWidthMm: 66.68,
    labelHeightMm: 25.4,
    leftMarginMm: 4.76,
    topMarginMm: 12.7,
    hPitchMm: 69.85,
    vPitchMm: 25.4,
  },
  {
    id: "5163",
    slug: "avery-5163",
    code: "5163",
    aliases: ["8163"],
    name: "Shipping / product",
    use: "Jar fronts, shipping labels, and 4 × 2 in product labels",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 5,
    labelWidthMm: 101.6,
    labelHeightMm: 50.8,
    leftMarginMm: 3.95,
    topMarginMm: 12.7,
    hPitchMm: 106.38,
    vPitchMm: 50.8,
  },
  {
    id: "5164",
    slug: "avery-5164",
    code: "5164",
    aliases: ["8164"],
    name: "Large product / bottle front",
    use: "Bottle fronts, large jar labels, and 4 × 3⅓ in product panels",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 3,
    labelWidthMm: 101.6,
    labelHeightMm: 84.67,
    leftMarginMm: 3.95,
    topMarginMm: 12.7,
    hPitchMm: 106.38,
    vPitchMm: 84.65,
  },
  {
    id: "22807",
    slug: "avery-22807",
    code: "22807",
    aliases: [],
    name: "2 in round",
    use: "Jar lids, candle bottoms, and 2 inch circular seals",
    region: "US",
    paper: "letter",
    shape: "round",
    cols: 3,
    rows: 4,
    labelWidthMm: 50.8,
    labelHeightMm: 50.8,
    leftMarginMm: 15.87,
    topMarginMm: 15.87,
    hPitchMm: 66.67,
    vPitchMm: 65.6,
  },
  {
    id: "22806",
    slug: "avery-22806",
    code: "22806",
    aliases: [],
    name: "2 in square",
    use: "Square jar labels, soap bands, and 2 inch product marks",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 3,
    rows: 4,
    labelWidthMm: 50.8,
    labelHeightMm: 50.8,
    leftMarginMm: 15.87,
    topMarginMm: 15.87,
    hPitchMm: 66.67,
    vPitchMm: 65.6,
  },
  {
    id: "22830",
    slug: "avery-22830",
    code: "22830",
    aliases: [],
    name: "2½ in round",
    use: "Larger jar lids, candle tops, and 2.5 inch seals",
    region: "US",
    paper: "letter",
    shape: "round",
    cols: 3,
    rows: 3,
    labelWidthMm: 63.5,
    labelHeightMm: 63.5,
    leftMarginMm: 7.94,
    topMarginMm: 15.87,
    hPitchMm: 68.28,
    vPitchMm: 92.07,
  },
  {
    id: "8293",
    slug: "avery-8293",
    code: "8293",
    aliases: [],
    name: "1½ in round",
    use: "Small lids, tin tops, and 1.5 inch seals",
    region: "US",
    paper: "letter",
    shape: "round",
    cols: 4,
    rows: 5,
    labelWidthMm: 38.1,
    labelHeightMm: 38.1,
    leftMarginMm: 12.7,
    topMarginMm: 19.05,
    hPitchMm: 50.8,
    vPitchMm: 50.8,
  },
  {
    id: "22822",
    slug: "avery-22822",
    code: "22822",
    aliases: [],
    name: "3 × 2 in rectangle",
    use: "Jar fronts, wax melts, and 3 × 2 in product labels",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 4,
    labelWidthMm: 76.2,
    labelHeightMm: 50.8,
    leftMarginMm: 21.59,
    topMarginMm: 33.34,
    hPitchMm: 96.52,
    vPitchMm: 53.97,
  },
  {
    id: "22804",
    slug: "avery-22804",
    code: "22804",
    aliases: [],
    name: "2½ × 1½ in oval",
    use: "Oval jar fronts, soap labels, and 2.5 × 1.5 in seals",
    region: "US",
    paper: "letter",
    shape: "oval",
    cols: 3,
    rows: 6,
    labelWidthMm: 63.5,
    labelHeightMm: 38.1,
    leftMarginMm: 9.38,
    topMarginMm: 16.0,
    hPitchMm: 66.82,
    vPitchMm: 41.86,
  },
  {
    id: "L7160",
    slug: "avery-l7160",
    code: "L7160",
    aliases: ["J8160"],
    name: "Standard EU address",
    use: "EU address labels and 63.5 × 38.1 mm product stickers",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 3,
    rows: 7,
    labelWidthMm: 63.5,
    labelHeightMm: 38.1,
    leftMarginMm: 7.2,
    topMarginMm: 15.19,
    hPitchMm: 66.04,
    vPitchMm: 38.1,
  },
  {
    id: "L7163",
    slug: "avery-l7163",
    code: "L7163",
    aliases: [],
    name: "Parcel / product",
    use: "EU parcel labels and 99.1 × 38.1 mm product strips",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 2,
    rows: 7,
    labelWidthMm: 99.06,
    labelHeightMm: 38.1,
    leftMarginMm: 4.67,
    topMarginMm: 15.19,
    hPitchMm: 101.6,
    vPitchMm: 38.1,
  },
  {
    id: "L3416",
    slug: "avery-l3416",
    code: "L3416",
    aliases: ["L7106"],
    name: "60 mm round",
    use: "EU jar lids, candle bottoms, and 60 mm circular seals",
    region: "EU",
    paper: "a4",
    shape: "round",
    cols: 3,
    rows: 4,
    labelWidthMm: 60.01,
    labelHeightMm: 60.01,
    leftMarginMm: 8.01,
    topMarginMm: 18.03,
    hPitchMm: 66.99,
    vPitchMm: 67.01,
  },
];

export const TEMPLATE_BY_SLUG = new Map(TEMPLATES.map((t) => [t.slug, t]));
export const TEMPLATE_BY_ID = new Map(TEMPLATES.map((t) => [t.id.toLowerCase(), t]));

export function getTemplate(idOrSlug: string | null | undefined): LabelTemplate | undefined {
  if (!idOrSlug) return undefined;
  const key = idOrSlug.trim().toLowerCase();
  return TEMPLATE_BY_SLUG.get(key) ?? TEMPLATE_BY_ID.get(key) ?? TEMPLATES.find((t) => t.aliases.some((a) => a.toLowerCase() === key));
}

export function requireTemplate(idOrSlug: string): LabelTemplate {
  const template = getTemplate(idOrSlug);
  if (!template) {
    throw new Error(`Unknown template: ${idOrSlug}`);
  }
  return template;
}

export function labelCount(template: LabelTemplate): number {
  return template.cols * template.rows;
}

export function hGapMm(template: LabelTemplate): number {
  return template.hPitchMm - template.labelWidthMm;
}

export function vGapMm(template: LabelTemplate): number {
  return template.vPitchMm - template.labelHeightMm;
}

export function paperOf(template: LabelTemplate): PaperSpec {
  return PAPERS[template.paper];
}

export function shapeLabel(shape: LabelShape): string {
  if (shape === "round") return "Round";
  if (shape === "oval") return "Oval";
  return "Rectangle";
}

export function searchTemplates(query: string): LabelTemplate[] {
  const q = query.trim().toLowerCase();
  if (!q) return TEMPLATES;
  return TEMPLATES.filter((t) => {
    const hay = [t.code, t.slug, t.name, t.use, t.region, t.paper, t.shape, ...t.aliases]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
