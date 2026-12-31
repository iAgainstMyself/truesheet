# TrueSheet

Print-accurate Avery-compatible US Letter and A4 label sheet PDFs, generated in the browser.

Live app: [https://truesheet.stoicageorge.com](https://truesheet.stoicageorge.com)

TrueSheet stores verified millimetre geometry for US Letter and A4 sheet codes, previews round, oval, and rectangular dies, and exports a lossless PDF with printer nudge and scale correction. Compatible with Avery® sheets; not affiliated with Avery Products Corporation.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test
npm run build
```

## What v1 includes

- Verified templates, including 5160, 5161, 5162, 5163, 5164, 5165, 5167, 5168, 5195, 5266, 22805, 22806, 22807, 22808, 22820, 22822, 22827, 22830, 8293, 22804, 94102, 94103, 94513, L7160, L7161, L7162, L7163, L7164, L7165, L7173, L7651, and L3416
- Browser label designer with PNG/JPG/SVG artwork and four text layers
- Partial-sheet cell selection
- Calibration PDF with 100 mm rulers, plus X/Y nudge and scale correction
- Client-side `pdf-lib` export at Letter 612 × 792 pt and A4 595.28 × 841.89 pt
- Template landing pages at `/templates/avery-<code>`
- TrueSheet Pro waitlist at `/pro`, stored in Postgres when published

Artwork and label text stay in the browser. Waitlist emails are saved only to notify early-access interest.
