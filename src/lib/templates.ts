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
  intro: string;
  seoTitle: string;
  seoDescription: string;
  sourceUrl: string;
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
 * Verified sheet geometry, in millimetres.
 * US values measured from official Avery blank template PDFs linked from avery.com template pages.
 * EU values measured from official Avery UK Word templates, exported to PDF so the drawn label cells can be read.
 * Label sizes follow the official template-page dimensions; margins and pitch come from those blank templates.
 */
export const TEMPLATES: LabelTemplate[] = [
  {
    id: "5160",
    slug: "avery-5160",
    code: "5160",
    aliases: ["8160", "5260", "18160", "5520"],
    name: "Address / small product",
    use: "Address labels, sample jars, and small product stickers",
    intro:
      "Avery 5160 is the standard US Letter address sheet: 1 × 2-5/8 in labels, 30 per sheet, in 3 columns and 10 rows. Use it for mailing addresses, sample jars, and small product stickers.",
    seoTitle: 'Avery 5160 Template – Free Printable 1" x 2-5/8" Address Labels | TrueSheet',
    seoDescription:
      "Free Avery 5160 template for 1 × 2-5/8 inch address labels, 30 per US Letter sheet. Same layout as 8160, 5260, 18160, and 5520. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5160",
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
    id: "5161",
    slug: "avery-5161",
    code: "5161",
    aliases: ["5261", "8161"],
    name: "Wide address",
    use: "Wide address labels, file labels, and 1 × 4 in strips",
    intro:
      "Avery 5161 is a wide address sheet: 1 × 4 in labels, 20 per US Letter page, in 2 columns and 10 rows. The extra width suits longer addresses, file labels, and narrow product strips.",
    seoTitle: 'Avery 5161 Template – Free Printable 1" x 4" Address Labels | TrueSheet',
    seoDescription:
      "Free Avery 5161 template for 1 × 4 inch labels, 20 per US Letter sheet. Officially compatible with 5261 and 8161. Enter text or artwork and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5161",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 10,
    labelWidthMm: 101.6,
    labelHeightMm: 25.4,
    leftMarginMm: 4.23,
    topMarginMm: 12.7,
    hPitchMm: 106.38,
    vPitchMm: 25.4,
  },
  {
    id: "5162",
    slug: "avery-5162",
    code: "5162",
    aliases: ["5262", "8162"],
    name: "Large address",
    use: "Large address labels, binders, and 1-1/3 × 4 in labels",
    intro:
      "Avery 5162 uses 1-1/3 × 4 in labels, 14 per US Letter sheet, in 2 columns and 7 rows. It is the larger address format for binders, packages, and labels that need a second line of type.",
    seoTitle: 'Avery 5162 Template – Free Printable 1-1/3" x 4" Address Labels | TrueSheet',
    seoDescription:
      "Free Avery 5162 template for 1-1/3 × 4 inch labels, 14 per US Letter sheet. Officially compatible with 5262 and 8162. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5162",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 7,
    labelWidthMm: 101.6,
    labelHeightMm: 33.87,
    leftMarginMm: 3.95,
    topMarginMm: 21.15,
    hPitchMm: 106.36,
    vPitchMm: 33.87,
  },
  {
    id: "5163",
    slug: "avery-5163",
    code: "5163",
    aliases: ["8163", "18163", "5263", "5523"],
    name: "Shipping / product",
    use: "Jar fronts, shipping labels, and 4 × 2 in product labels",
    intro:
      "Avery 5163 is the common 2 × 4 in shipping sheet: 10 labels on US Letter, in 2 columns and 5 rows. Use it for parcels, jar fronts, and product labels that need a readable address block.",
    seoTitle: 'Avery 5163 Template – Free Printable 2" x 4" Shipping Labels | TrueSheet',
    seoDescription:
      "Free Avery 5163 template for 2 × 4 inch shipping labels, 10 per US Letter sheet. Same layout as 8163, 18163, 5263, and 5523. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5163",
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
    aliases: ["8164", "5264", "5524"],
    name: "Large product / bottle front",
    use: "Bottle fronts, large jar labels, and 4 × 3⅓ in product panels",
    intro:
      "Avery 5164 is a large product sheet: 3-1/3 × 4 in labels, 6 per US Letter page, in 2 columns and 3 rows. It fits bottle fronts, large jar panels, and shipping labels that need more height.",
    seoTitle: 'Avery 5164 Template – Free Printable 3-1/3" x 4" Shipping Labels | TrueSheet',
    seoDescription:
      "Free Avery 5164 template for 3-1/3 × 4 inch labels, 6 per US Letter sheet. Officially compatible with 8164, 5264, and 5524. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5164",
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
    id: "5165",
    slug: "avery-5165",
    code: "5165",
    aliases: ["8165", "5265"],
    name: "Full-sheet shipping",
    use: "Full-page shipping labels and one large label per sheet",
    intro:
      "Avery 5165 is a full-sheet label: one 8-1/2 × 11 in label covering the US Letter page. Use it when a parcel or carton needs a single large shipping label with no grid.",
    seoTitle: 'Avery 5165 Template – Free Printable 8-1/2" x 11" Full Sheet Labels | TrueSheet',
    seoDescription:
      "Free Avery 5165 template for one full-sheet 8-1/2 × 11 inch label on US Letter. Officially compatible with 8165 and 5265. Design the page and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5165",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 1,
    rows: 1,
    labelWidthMm: 215.9,
    labelHeightMm: 279.4,
    leftMarginMm: 0,
    topMarginMm: 0,
    hPitchMm: 215.9,
    vPitchMm: 279.4,
  },
  {
    id: "5167",
    slug: "avery-5167",
    code: "5167",
    aliases: ["8167", "18167"],
    name: "Return address",
    use: "Return address labels, price stickers, and small inventory marks",
    intro:
      "Avery 5167 is the return-address sheet: 1/2 × 1-3/4 in labels, 80 per US Letter page, in 4 columns and 20 rows. It is the usual size for return addresses, price stickers, and short inventory codes.",
    seoTitle: 'Avery 5167 Template – Free Printable 1/2" x 1-3/4" Return Address Labels | TrueSheet',
    seoDescription:
      "Free Avery 5167 template for 1/2 × 1-3/4 inch return address labels, 80 per US Letter sheet. Same layout as 8167 and 18167. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5167",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 4,
    rows: 20,
    labelWidthMm: 44.45,
    labelHeightMm: 12.7,
    leftMarginMm: 7.62,
    topMarginMm: 12.7,
    hPitchMm: 52.07,
    vPitchMm: 12.7,
  },
  {
    id: "5168",
    slug: "avery-5168",
    code: "5168",
    aliases: ["8168"],
    name: "Half-sheet shipping",
    use: "Large shipping labels and 3-1/2 × 5 in parcel labels",
    intro:
      "Avery 5168 prints 4 labels per US Letter sheet, each 3-1/2 × 5 in, in 2 columns and 2 rows. Use it for parcels that need a larger address block than a 5163 label.",
    seoTitle: 'Avery 5168 Template – Free Printable 3-1/2" x 5" Shipping Labels | TrueSheet',
    seoDescription:
      "Free Avery 5168 template for 3-1/2 × 5 inch shipping labels, 4 per US Letter sheet. Officially compatible with 8168. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5168",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 2,
    labelWidthMm: 88.9,
    labelHeightMm: 127,
    leftMarginMm: 12.7,
    topMarginMm: 12.7,
    hPitchMm: 101.6,
    vPitchMm: 127,
  },
  {
    id: "5195",
    slug: "avery-5195",
    code: "5195",
    aliases: ["8195"],
    name: "Small return address",
    use: "Return addresses, price labels, and 2/3 × 1-3/4 in stickers",
    intro:
      "Avery 5195 is a compact return-address sheet: 2/3 × 1-3/4 in labels, 60 per US Letter page, in 4 columns and 15 rows. It sits between a 5167 mini label and a full address label.",
    seoTitle: 'Avery 5195 Template – Free Printable 2/3" x 1-3/4" Return Address Labels | TrueSheet',
    seoDescription:
      "Free Avery 5195 template for 2/3 × 1-3/4 inch labels, 60 per US Letter sheet. Officially compatible with 8195. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5195",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 4,
    rows: 15,
    labelWidthMm: 44.45,
    labelHeightMm: 16.76,
    leftMarginMm: 7.62,
    topMarginMm: 13.97,
    hPitchMm: 52.07,
    vPitchMm: 16.76,
  },
  {
    id: "5266",
    slug: "avery-5266",
    code: "5266",
    aliases: ["5166"],
    name: "File folder",
    use: "File folder labels, binder tabs, and 2/3 × 3-7/16 in strips",
    intro:
      "Avery 5266 is the file-folder sheet: 2/3 × 3-7/16 in labels, 30 per US Letter page, in 2 columns and 15 rows. Use it for folder tabs, binder labels, and short filing titles.",
    seoTitle: 'Avery 5266 Template – Free Printable 2/3" x 3-7/16" File Folder Labels | TrueSheet',
    seoDescription:
      "Free Avery 5266 template for 2/3 × 3-7/16 inch file folder labels, 30 per US Letter sheet. Officially compatible with 5166. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/5266",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 15,
    labelWidthMm: 87.33,
    labelHeightMm: 16.92,
    leftMarginMm: 13.48,
    topMarginMm: 12.7,
    hPitchMm: 101.6,
    vPitchMm: 16.92,
  },
  {
    id: "22807",
    slug: "avery-22807",
    code: "22807",
    aliases: ["22877"],
    name: "2 in round",
    use: "Jar lids, candle bottoms, and 2 inch circular seals",
    intro:
      "Avery 22807 is a 2 inch round sheet: 12 circles on US Letter, in 3 columns and 4 rows. Use it for jar lids, candle bottoms, and circular seals.",
    seoTitle: 'Avery 22807 Template – Free Printable 2" Round Labels | TrueSheet',
    seoDescription:
      "Free Avery 22807 template for 2 inch round labels, 12 per US Letter sheet. Officially compatible with 22877. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22807",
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
    aliases: ["22853"],
    name: "2 in square",
    use: "Square jar labels, soap bands, and 2 inch product marks",
    intro:
      "Avery 22806 is a 2 inch square sheet: 12 labels on US Letter, in 3 columns and 4 rows. It shares the 22807 grid, with square dies instead of circles.",
    seoTitle: 'Avery 22806 Template – Free Printable 2" Square Labels | TrueSheet',
    seoDescription:
      "Free Avery 22806 template for 2 × 2 inch square labels, 12 per US Letter sheet. Officially compatible with 22853. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22806",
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
    id: "22805",
    slug: "avery-22805",
    code: "22805",
    aliases: [],
    name: "1½ in square",
    use: "Small square jar labels, soap marks, and 1.5 inch stickers",
    intro:
      "Avery 22805 is a 1-1/2 inch square sheet: 24 labels on US Letter, in 4 columns and 6 rows. Use it for small jar lids, soap labels, and compact product marks.",
    seoTitle: 'Avery 22805 Template – Free Printable 1-1/2" Square Labels | TrueSheet',
    seoDescription:
      "Free Avery 22805 template for 1-1/2 × 1-1/2 inch square labels, 24 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22805",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 4,
    rows: 6,
    labelWidthMm: 38.1,
    labelHeightMm: 38.1,
    leftMarginMm: 19.81,
    topMarginMm: 12.7,
    hPitchMm: 46.06,
    vPitchMm: 43.18,
  },
  {
    id: "22830",
    slug: "avery-22830",
    code: "22830",
    aliases: [],
    name: "2½ in round",
    use: "Larger jar lids, candle tops, and 2.5 inch seals",
    intro:
      "Avery 22830 is a 2-1/2 inch round sheet: 9 circles on US Letter, in 3 columns and 3 rows. Use it for larger jar lids, candle tops, and round seals.",
    seoTitle: 'Avery 22830 Template – Free Printable 2-1/2" Round Labels | TrueSheet',
    seoDescription:
      "Free Avery 22830 template for 2-1/2 inch round labels, 9 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22830",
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
    id: "22808",
    slug: "avery-22808",
    code: "22808",
    aliases: ["22818"],
    name: "2½ in round, print-to-edge",
    use: "2.5 inch round seals, jar lids, and candle tops",
    intro:
      "Avery 22808 is a 2-1/2 inch round sheet: 9 circles on US Letter, in 3 columns and 3 rows. Avery lists 22818 on the same template. Use it for jar lids and round seals.",
    seoTitle: 'Avery 22808 Template – Free Printable 2-1/2" Round Labels | TrueSheet',
    seoDescription:
      "Free Avery 22808 template for 2-1/2 inch round labels, 9 per US Letter sheet. Officially compatible with 22818. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22808",
    region: "US",
    paper: "letter",
    shape: "round",
    cols: 3,
    rows: 3,
    labelWidthMm: 63.5,
    labelHeightMm: 63.5,
    leftMarginMm: 7.94,
    topMarginMm: 15.88,
    hPitchMm: 68.28,
    vPitchMm: 92.08,
  },
  {
    id: "8293",
    slug: "avery-8293",
    code: "8293",
    aliases: [],
    name: "1½ in round",
    use: "Small lids, tin tops, and 1.5 inch seals",
    intro:
      "Avery 8293 is a 1-1/2 inch round sheet: 20 circles on US Letter, in 4 columns and 5 rows. Use it for small lids, tin tops, and round seals.",
    seoTitle: 'Avery 8293 Template – Free Printable 1-1/2" Round Labels | TrueSheet',
    seoDescription:
      "Free Avery 8293 template for 1-1/2 inch round labels, 20 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/8293",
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
    intro:
      "Avery 22822 is a 3 × 2 in rectangle sheet: 8 labels on US Letter, in 2 columns and 4 rows. Use it for jar fronts, wax melts, and product labels.",
    seoTitle: 'Avery 22822 Template – Free Printable 2" x 3" Rectangular Labels | TrueSheet',
    seoDescription:
      "Free Avery 22822 template for 2 × 3 inch rectangular labels, 8 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22822",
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
    intro:
      "Avery 22804 is a 2-1/2 × 1-1/2 in oval sheet: 18 labels on US Letter, in 3 columns and 6 rows. Use it for oval jar fronts, soap labels, and seals.",
    seoTitle: 'Avery 22804 Template – Free Printable 1-1/2" x 2-1/2" Oval Labels | TrueSheet',
    seoDescription:
      "Free Avery 22804 template for 1-1/2 × 2-1/2 inch oval labels, 18 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22804",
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
    id: "22820",
    slug: "avery-22820",
    code: "22820",
    aliases: [],
    name: "3⅓ × 2 in oval",
    use: "Larger oval jar fronts, soap labels, and 3-1/3 × 2 in seals",
    intro:
      "Avery 22820 is a 3-1/3 × 2 in oval sheet: 8 labels on US Letter, in 2 columns and 4 rows. Use it for larger oval jar fronts and soap labels.",
    seoTitle: 'Avery 22820 Template – Free Printable 2" x 3-1/3" Oval Labels | TrueSheet',
    seoDescription:
      "Free Avery 22820 template for 2 × 3-1/3 inch oval labels, 8 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22820",
    region: "US",
    paper: "letter",
    shape: "oval",
    cols: 2,
    rows: 4,
    labelWidthMm: 84.67,
    labelHeightMm: 50.8,
    leftMarginMm: 19.05,
    topMarginMm: 25.4,
    hPitchMm: 93.12,
    vPitchMm: 59.25,
  },
  {
    id: "22827",
    slug: "avery-22827",
    code: "22827",
    aliases: [],
    name: "Durable rectangle",
    use: "Durable product labels and 3-1/2 × 4-3/4 in panels",
    intro:
      "Avery 22827 is a durable rectangle sheet: 3-1/2 × 4-3/4 in labels, 4 per US Letter page, in 2 columns and 2 rows. Use it for product panels that need a tougher face stock.",
    seoTitle: 'Avery 22827 Template – Free Printable 3-1/2" x 4-3/4" Labels | TrueSheet',
    seoDescription:
      "Free Avery 22827 template for 3-1/2 × 4-3/4 inch rectangular labels, 4 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/22827",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 2,
    rows: 2,
    labelWidthMm: 88.9,
    labelHeightMm: 120.65,
    leftMarginMm: 12.7,
    topMarginMm: 17.46,
    hPitchMm: 101.6,
    vPitchMm: 123.83,
  },
  {
    id: "94102",
    slug: "avery-94102",
    code: "94102",
    aliases: [],
    name: "¾ in square",
    use: "Small square stickers, color codes, and 3/4 inch marks",
    intro:
      "Avery 94102 is a 3/4 inch square sheet: 80 labels on US Letter, in 8 columns and 10 rows. Use it for color codes, small seals, and compact square stickers.",
    seoTitle: 'Avery 94102 Template – Free Printable 3/4" Square Labels | TrueSheet',
    seoDescription:
      "Free Avery 94102 template for 3/4 × 3/4 inch square labels, 80 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/94102",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 8,
    rows: 10,
    labelWidthMm: 19.05,
    labelHeightMm: 19.05,
    leftMarginMm: 9.53,
    topMarginMm: 15.88,
    hPitchMm: 25.4,
    vPitchMm: 25.4,
  },
  {
    id: "94103",
    slug: "avery-94103",
    code: "94103",
    aliases: [],
    name: "1 in square",
    use: "One-inch square stickers, seals, and small product marks",
    intro:
      "Avery 94103 is a 1 inch square sheet: 48 labels on US Letter, in 6 columns and 8 rows. Use it for seals, size dots, and small square product marks.",
    seoTitle: 'Avery 94103 Template – Free Printable 1" Square Labels | TrueSheet',
    seoDescription:
      "Free Avery 94103 template for 1 × 1 inch square labels, 48 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/94103",
    region: "US",
    paper: "letter",
    shape: "rect",
    cols: 6,
    rows: 8,
    labelWidthMm: 25.4,
    labelHeightMm: 25.4,
    leftMarginMm: 15.88,
    topMarginMm: 15.88,
    hPitchMm: 31.75,
    vPitchMm: 31.75,
  },
  {
    id: "94513",
    slug: "avery-94513",
    code: "94513",
    aliases: [],
    name: "3 in round",
    use: "Large round seals, jar lids, and 3 inch circles",
    intro:
      "Avery 94513 is a 3 inch round sheet: 6 circles on US Letter, in 2 columns and 3 rows. Use it for large jar lids, candle tops, and round seals.",
    seoTitle: 'Avery 94513 Template – Free Printable 3" Round Labels | TrueSheet',
    seoDescription:
      "Free Avery 94513 template for 3 inch round labels, 6 per US Letter sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.com/templates/94513",
    region: "US",
    paper: "letter",
    shape: "round",
    cols: 2,
    rows: 3,
    labelWidthMm: 76.2,
    labelHeightMm: 76.2,
    leftMarginMm: 15.88,
    topMarginMm: 15.88,
    hPitchMm: 107.95,
    vPitchMm: 85.73,
  },
  {
    id: "L7160",
    slug: "avery-l7160",
    code: "L7160",
    aliases: ["J8160"],
    name: "Standard EU address",
    use: "EU address labels and 63.5 × 38.1 mm product stickers",
    intro:
      "Avery L7160 is the standard A4 address sheet: 63.5 × 38.1 mm labels, 21 per sheet, in 3 columns and 7 rows. Use it for EU mailing addresses and product stickers.",
    seoTitle: "Avery L7160 Template – Free Printable 63.5 × 38.1 mm Address Labels | TrueSheet",
    seoDescription:
      "Free Avery L7160 template for 63.5 × 38.1 mm address labels, 21 per A4 sheet. Also used for J8160. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7160",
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
    id: "L7161",
    slug: "avery-l7161",
    code: "L7161",
    aliases: [],
    name: "EU address, taller",
    use: "A4 address labels and 63.5 × 46.56 mm product stickers",
    intro:
      "Avery L7161 is a taller A4 address sheet: 63.5 × 46.56 mm labels, 18 per sheet, in 3 columns and 6 rows. Use it when an address or product sticker needs more height than L7160.",
    seoTitle: "Avery L7161 Template – Free Printable 63.5 × 46.56 mm Address Labels | TrueSheet",
    seoDescription:
      "Free Avery L7161 template for 63.5 × 46.56 mm labels, 18 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7161",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 3,
    rows: 6,
    labelWidthMm: 63.5,
    labelHeightMm: 46.56,
    leftMarginMm: 7.21,
    topMarginMm: 8.86,
    hPitchMm: 66.04,
    vPitchMm: 46.57,
  },
  {
    id: "L7162",
    slug: "avery-l7162",
    code: "L7162",
    aliases: [],
    name: "EU wide address",
    use: "Wide A4 address labels and 99.06 × 33.87 mm strips",
    intro:
      "Avery L7162 is a wide A4 address sheet: 99.06 × 33.87 mm labels, 16 per sheet, in 2 columns and 8 rows. Use it for longer addresses and wide product strips.",
    seoTitle: "Avery L7162 Template – Free Printable 99.06 × 33.87 mm Address Labels | TrueSheet",
    seoDescription:
      "Free Avery L7162 template for 99.06 × 33.87 mm labels, 16 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7162",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 2,
    rows: 8,
    labelWidthMm: 99.06,
    labelHeightMm: 33.87,
    leftMarginMm: 4.67,
    topMarginMm: 13.05,
    hPitchMm: 101.6,
    vPitchMm: 33.87,
  },
  {
    id: "L7163",
    slug: "avery-l7163",
    code: "L7163",
    aliases: [],
    name: "Parcel / product",
    use: "EU parcel labels and 99.1 × 38.1 mm product strips",
    intro:
      "Avery L7163 is a wide A4 parcel sheet: 99.06 × 38.1 mm labels, 14 per sheet, in 2 columns and 7 rows. Use it for parcels and product strips.",
    seoTitle: "Avery L7163 Template – Free Printable 99.06 × 38.1 mm Parcel Labels | TrueSheet",
    seoDescription:
      "Free Avery L7163 template for 99.06 × 38.1 mm labels, 14 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7163",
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
    id: "L7164",
    slug: "avery-l7164",
    code: "L7164",
    aliases: [],
    name: "EU large address",
    use: "Large A4 address labels and 63.5 × 71.97 mm panels",
    intro:
      "Avery L7164 is a large A4 label sheet: 63.5 × 71.967 mm labels, 12 per sheet, in 3 columns and 4 rows. Use it for larger address blocks and product panels.",
    seoTitle: "Avery L7164 Template – Free Printable 63.5 × 71.97 mm Labels | TrueSheet",
    seoDescription:
      "Free Avery L7164 template for 63.5 × 71.967 mm labels, 12 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7164",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 3,
    rows: 4,
    labelWidthMm: 63.5,
    labelHeightMm: 71.97,
    leftMarginMm: 7.21,
    topMarginMm: 4.6,
    hPitchMm: 66.04,
    vPitchMm: 71.97,
  },
  {
    id: "L7165",
    slug: "avery-l7165",
    code: "L7165",
    aliases: [],
    name: "EU parcel",
    use: "A4 parcel labels and 99.06 × 67.73 mm shipping panels",
    intro:
      "Avery L7165 is an A4 parcel sheet: 99.06 × 67.73 mm labels, 8 per sheet, in 2 columns and 4 rows. Use it for shipping labels that need a full address and a short note.",
    seoTitle: "Avery L7165 Template – Free Printable 99.06 × 67.73 mm Parcel Labels | TrueSheet",
    seoDescription:
      "Free Avery L7165 template for 99.06 × 67.73 mm parcel labels, 8 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7165",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 2,
    rows: 4,
    labelWidthMm: 99.06,
    labelHeightMm: 67.73,
    leftMarginMm: 4.67,
    topMarginMm: 13.07,
    hPitchMm: 101.6,
    vPitchMm: 67.73,
  },
  {
    id: "L7173",
    slug: "avery-l7173",
    code: "L7173",
    aliases: [],
    name: "EU mailing",
    use: "A4 mailing labels and 99.06 × 57 mm address panels",
    intro:
      "Avery L7173 is an A4 mailing sheet: 99.06 × 57 mm labels, 10 per sheet, in 2 columns and 5 rows. Use it for mailing labels that need more height than L7163.",
    seoTitle: "Avery L7173 Template – Free Printable 99.06 × 57 mm Mailing Labels | TrueSheet",
    seoDescription:
      "Free Avery L7173 template for 99.06 × 57 mm mailing labels, 10 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7173",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 2,
    rows: 5,
    labelWidthMm: 99.06,
    labelHeightMm: 57,
    leftMarginMm: 4.67,
    topMarginMm: 6.02,
    hPitchMm: 101.6,
    vPitchMm: 57.01,
  },
  {
    id: "L7651",
    slug: "avery-l7651",
    code: "L7651",
    aliases: [],
    name: "EU mini address",
    use: "Mini A4 address labels and 38.1 × 21.17 mm return-address stickers",
    intro:
      "Avery L7651 is the mini A4 address sheet: 38.1 × 21.17 mm labels, 65 per sheet, in 5 columns and 13 rows. Use it for return addresses and small product stickers.",
    seoTitle: "Avery L7651 Template – Free Printable 38.1 × 21.17 mm Mini Address Labels | TrueSheet",
    seoDescription:
      "Free Avery L7651 template for 38.1 × 21.17 mm mini address labels, 65 per A4 sheet. Design the sheet and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l7651",
    region: "EU",
    paper: "a4",
    shape: "rect",
    cols: 5,
    rows: 13,
    labelWidthMm: 38.1,
    labelHeightMm: 21.17,
    leftMarginMm: 4.67,
    topMarginMm: 10.94,
    hPitchMm: 40.64,
    vPitchMm: 21.17,
  },
  {
    id: "L3416",
    slug: "avery-l3416",
    code: "L3416",
    aliases: ["L7106"],
    name: "60 mm round",
    use: "EU jar lids, candle bottoms, and 60 mm circular seals",
    intro:
      "Avery L3416 is a 60 mm round sheet on A4: 12 circles, in 3 columns and 4 rows. Use it for EU jar lids, candle bottoms, and circular seals.",
    seoTitle: "Avery L3416 Template – Free Printable 60 mm Round Labels | TrueSheet",
    seoDescription:
      "Free Avery L3416 template for 60 mm round labels, 12 per A4 sheet. Also used for L7106. Design and export a print-accurate PDF.",
    sourceUrl: "https://www.avery.co.uk/template-l3416",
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

export function relatedTemplates(template: LabelTemplate, limit = 4): LabelTemplate[] {
  const area = template.labelWidthMm * template.labelHeightMm;
  return TEMPLATES.filter((candidate) => candidate.id !== template.id)
    .sort((a, b) => {
      const paperRank = Number(a.paper !== template.paper) - Number(b.paper !== template.paper);
      if (paperRank !== 0) return paperRank;
      const areaDelta =
        Math.abs(a.labelWidthMm * a.labelHeightMm - area) - Math.abs(b.labelWidthMm * b.labelHeightMm - area);
      if (areaDelta !== 0) return areaDelta;
      return a.code.localeCompare(b.code);
    })
    .slice(0, limit);
}

export function searchTemplates(query: string): LabelTemplate[] {
  const q = query.trim().toLowerCase();
  if (!q) return TEMPLATES;
  return TEMPLATES.filter((t) => {
    const hay = [t.code, t.slug, t.name, t.use, t.intro, t.region, t.paper, t.shape, ...t.aliases]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
