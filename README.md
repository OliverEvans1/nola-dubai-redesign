# NOLA Dubai — redesign build

Production-oriented redesign of the current `noladubai.com` information architecture, rebuilt on **Next.js App Router + React + TypeScript** with a responsive, mobile-first implementation.

## Run

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

Vercel can deploy the folder directly.

## Routes

- `/` — new homepage
- `/city-walk` — Nola Bijou Bistro & Bar
- `/jlt` — Nola Eatery & Social House
- `/menus` — unified menu hub using the live official PDF links
- `/whats-on` — business lunch, happy hour, ladies night, live jazz
- `/reservations` — venue selection + live Eat App booking links
- `/awards` — NOLA award history/highlights
- `/press` — selected press/buzz index
- `/contact` — both locations
- `/festive-season` — archived legacy seasonal page, explicitly marked historical

Legacy redirects are included for `/citywalk`, `/menu`, `/reservation`, `/booknow`, `/festiveseason`.

## Live integrations preserved

### Reservations
- City Walk: `https://eatapp.co/en/reserve/nola-city-walk-00c12b`
- JLT: `https://eatapp.co/reserve/nola-jumeirah-lake-towers`

The redesign intentionally sends the guest into the venue's real Eat App inventory rather than simulating availability.

### Google Maps
The directions links use the exact coordinates resolved from the original site's Google Maps short links.

### Menu PDFs
The current official NOLA PDF endpoints discovered on the live menu pages are preserved in `lib/site-data.ts`.

### Social
Verified public handle: `@noladubai`. Instagram and Facebook are linked; X is linked to the public `@noladubai` handle surfaced by current local listings.

## Newsletter

The visible newsletter form is implemented, but the original Wix site's underlying mailing-list submission endpoint is not exposed in the publicly crawlable page data. Configure any email platform/webhook in `.env.local`:

```bash
NEWSLETTER_WEBHOOK_URL=https://your-endpoint.example/subscribe
```

The API will POST:

```json
{ "email": "guest@example.com", "source": "nola-dubai-website" }
```

No fake subscription success is shown when the webhook is absent.

## Image strategy

Critical imagery is stored locally as optimized WebP files sourced from the live NOLA site. Secondary gallery imagery uses the site's `static.wixstatic.com` assets through Next Image remote optimization. This keeps the ZIP reasonably small while preserving authentic venue photography rather than generated imagery.

## Performance / UX decisions

- no animation library or bulky UI framework
- server components by default; only mobile nav + newsletter form are client components
- responsive `next/image`
- local optimized hero and primary venue imagery
- CSS-only interaction and texture
- reduced-motion support
- semantic headings, keyboard-accessible nav and forms
- Restaurant JSON-LD for both venues
- SEO metadata and canonical legacy redirects

## Content note

There is a timing discrepancy on the current site: the City Walk page describes business lunch as `12–5pm`, while the current linked business-lunch PDF says `12:00pm–3:45pm`. This build uses the menu PDF timing because it is the actual current offer document and notes the discrepancy in `SOURCE_AUDIT.md`.
