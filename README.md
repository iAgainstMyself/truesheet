# TrueSheet

TrueSheet is a free label-sheet app. Design Avery-compatible US Letter and A4 sheets in the browser, then export a print-accurate PDF with no watermark and no account.

Live app: [https://truesheet.apps.grok.bot](https://truesheet.apps.grok.bot)

TrueSheet is compatible with Avery® sheets and is not affiliated with Avery Products Corporation. Avery is a trademark of its owner.

## Features

- 12 verified sheet templates: 5160, 5163, 5164, 22807, 22806, 22830, 8293, 22822, 22804, L7160, L7163, and L3416
- Official millimetre geometry for round, oval, and rectangular dies
- Browser designer with PNG, JPG, and SVG artwork plus text layers
- Safe-area and bleed guides, optional die-cut outlines, and partial-sheet cell selection
- Calibration PDF with 100 mm rulers, crosshairs, and Actual Size instructions
- Printer correction: X/Y nudge in 0.1 mm steps and X/Y scale, stored in the browser
- Client-side PDF export at Letter 612 × 792 pt and A4 595.28 × 841.89 pt
- Template pages for each sheet code
- Optional TrueSheet Pro waitlist. Artwork and label text stay in the browser.

## Screenshots

Home page:

![TrueSheet home page](docs/screenshots/home.png)

Designer for the 2 inch round sheet:

![TrueSheet designer](docs/screenshots/designer.png)

Template page for the 2 inch square sheet:

![TrueSheet 22806 template page](docs/screenshots/template-22806.png)

## Tech stack

- Next.js 15 and React 19
- TypeScript
- Tailwind CSS 4
- pdf-lib and fontkit for PDF export
- Postgres for waitlist storage, with an embedded local database for development
- Vitest for geometry and PDF tests

Fonts: Libre Baskerville and Source Sans 3, both under the SIL Open Font License. See `licenses/`.

## Local setup

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/iAgainstMyself/truesheet.git
cd truesheet
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`.env.example` is enough for a local run. Leave `DATABASE_URL` empty to store the waitlist in the local `.pglite` database. Replace `TRUESHEET_WAITLIST_ADMIN` before using `/admin/waitlist`.

```bash
npm test
npm run build
npm start
```

## Deploy

1. Set `DATABASE_URL` to a Postgres database.
2. Set `TRUESHEET_WAITLIST_ADMIN` to a long unique password.
3. Optionally set `DATABASE_URL_UNPOOLED` if migrations should use a direct connection.
4. Install, build, and start:

```bash
npm ci
npm run build
npm start
```

`npm run build` applies the SQL files in `migrations/` when `DATABASE_URL` is set. The public demo stays at [https://truesheet.apps.grok.bot](https://truesheet.apps.grok.bot). A new deployment should use its own database and admin password. This repository does not include waitlist signups, database dumps, or credentials.

## Credit

Built by George Stoica ([@iAgainstMyself](https://x.com/iAgainstMyself)) with AI tools.

## License

MIT. See [LICENSE](LICENSE).
