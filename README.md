# منتدى مكة للإعاشة والتموين الغذائي 2027

موقع تعريفي رسمي لمنتدى مكة للإعاشة والتموين الغذائي 2027 — منصة الأعمال المتخصصة في قطاع الإعاشة والضيافة وتجهيزات المطابخ، تُقام في قلب مكة المكرمة.

**Makkah Catering & Food Supply Forum 2027** — a bilingual (Arabic / English) marketing site for the catering, food supply and hospitality forum in Makkah.

---

## Event facts

| | |
|---|---|
| **Dates** | Sunday 10 January 2027 · 2 Sha'ban 1448 |
| **Venue** | Hilton Makkah Convention Hall, Makkah, Saudi Arabia |
| **Organiser** | Green Projects (قرين بروجكتس) |
| **Early-bird offer** | 30% off until 15 November 2026 — 1,600 SAR/m² instead of 2,285 SAR/m² |
| **Sectors** | Food & Beverage · Kitchen & Catering Equipment · Catering & Food Service · Cold Chain · Packaging · Technology |

---

## Features

- **Bilingual, RTL-first** — Arabic is the default locale with a full English mirror. Every string lives in the dictionary; no copy is hard-coded in components.
- **Pine, champagne and ivory identity** — royal pine green (`#0B2B21 → #123B2C`), champagne gold (`#D4AF37`) and warm ivory (`#FBF7EE`), with Makkah arch motifs, eight-point stars and editorial asymmetry.
- **13 single-page sections** — hero, introduction, importance of location, idea & timing, objectives, forum sectors, target visitors, event experience, why exhibit, value of participation, early-bird pricing (with live calculator), partners, registration.
- **Makkah and catering photography** — full-bleed Kaaba hero, Masjid al-Haram arches, Makkah Clock Tower, chef and buffet imagery, with parallax and arch crops.
- **Live early-bird calculator** — enter a stand area (m²) to compare the early-bird and regular totals and see the saving.
- **Accessible interactions** — keyboard-friendly tabs, `aria-current` navigation, reduced-motion support, visible focus states.
- **Registration form** — exhibitor / visitor tabs with client-side validation and an API route at `/api/register`.
- **SEO** — per-locale metadata, Open Graph, `hreflang` alternates, JSON-LD `Event` schema, sitemap and robots.
- **Static-first** — both locales are prerendered by Next.js; no database required.

---

## Tech stack

- **Next.js 15** (App Router, React 19)
- **TypeScript** (strict)
- **Tailwind CSS 3**
- **Framer Motion 11**
- **next/font** — Amiri (Arabic display), Tajawal (Arabic UI), Cormorant Garamond (Latin display), Inter (Latin UI)

---

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000> — it redirects to `/ar`. The English site is at `/en`.

### Production build

```bash
npm run build
npm start
```

### Type check

```bash
npm run typecheck
```

---

## Project structure

```
content/
  ar.json               # Arabic dictionary — the source of truth for the Dictionary type
  en.json               # English dictionary, structurally identical to ar.json
public/images/          # Hero, introduction and conference photography + organiser logo
src/
  app/
    (rtl)/ar/           # Arabic routes (html lang="ar" dir="rtl")
    (ltr)/en/           # English routes (html lang="en" dir="ltr")
    LandingPage.tsx     # Section composition, shared by both locales
    globals.css         # Design tokens, type scale, buttons, utilities
    api/register/       # Registration endpoint
  components/           # One component per section, plus shared UI primitives
  lib/                  # Dictionary loader, types, i18n helpers, event facts
```

---

## Editing content

All copy, dates, prices and contact details live in **`content/ar.json`** and **`content/en.json`**.

1. Keep both files structurally identical.
2. `content/ar.json` drives the TypeScript `Dictionary` type, so a new key must be added to both files.
3. Prices for the early-bird calculator are in `earlyBird.earlyPrice` and `earlyBird.regularPrice` (SAR per m²).
4. Event dates are in `event.startISO` / `event.endISO`; the countdown reads them directly.

Contact details are in `organizer`, and the venue is in `location.venueTba`.

---

## Photography credits

Makkah photography is sourced from **Wikimedia Commons** and is used under the Creative Commons Attribution-ShareAlike licence (CC BY-SA). Author metadata is preserved in the image files:

- **Kaaba / Masjid al-Haram** — Moataz Egbaria, CC BY-SA 3.0.
- **Pilgrims around the Kaaba** — Adli Wahid.
- **Makkah central area** — Saudi Press Agency (SPA).
- **Makkah Clock Tower** — Picasa uploader, Wikimedia Commons.

Food, chef and hospitality photography is sourced from **Unsplash** under the Unsplash licence.

Attribution is shown to visitors on the `/ar/credits` and `/en/credits` pages, linked discreetly from the footer.

If you replace any photograph, update this section and the credits page, and keep the licence and attribution with the new asset.

## Registration email delivery

`/api/register` forwards every exhibitor inquiry to the team inbox through Resend. Set these environment variables in Vercel (Production + Preview):

- `RESEND_API_KEY` — from resend.com
- `REGISTER_NOTIFY_EMAIL` — inbox that receives inquiries (comma-separated for several)
- `REGISTER_FROM_EMAIL` — optional, defaults to `onboarding@resend.dev`; use a verified domain sender in production

Without them the endpoint still accepts submissions and logs a warning, but nothing reaches an inbox.

---

## Deployment

The project deploys to Vercel with zero configuration:

```bash
vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs and JSON-LD resolve correctly. Without it, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically, then `http://localhost:3000` as a fallback.

---

## Contact

**Green Projects — قرين بروجكتس**
Phone: +966 59 0401 777
Email: contact@gren-pro.com
Web: www.greeen-pro.com

---

© 2027 Green Projects. All rights reserved.
