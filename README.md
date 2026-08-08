# CN Square — Stationery & Art Supplies

A professional, minimalist website for **CN Square**, a stationery and art supply
store at 503 Nathan Road, Mong Kok, Hong Kong. Built with Next.js 16, TypeScript,
and Tailwind CSS 4. Designed mobile-first with a white + slate-grey palette and a
bilingual English / Cantonese (繁體中文) language prompt on first visit.

> ⚠️ This repository is for the **storefront website** only. It is not affiliated
> with any chain — CN Square is an independent shop.

---

## ✨ Features

- **Sticky header** with primary nav (Home / Products / About / Contact), call
  CTA, and an inline EN / 繁 language toggle.
- **First-visit language prompt** — a modal asks visitors to choose English or
  Cantonese on entry. The choice is saved to `localStorage` so they're never
  re-prompted; the inline toggle lets them switch on the fly.
- **Hero section** — business name, full address, "Open now · Until 10:00 PM"
  status badge, and a large store-interior photo.
- **Product showcase** — flush editorial-style grid for Fine Art Supplies,
  School Stationery, and Office Equipment, each with photo, description, and a
  curated bullet list.
- **Google Reviews block** — pulls live reviews (rating + count + snippets) from
  the Google Places API. Stars are Google-yellow, the Google "G" logo is shown
  on every review card and in the rating summary. Falls back to representative
  sample reviews when no API key is configured.
- **Business hours** — semantic table listing all 7 days at 10:00 AM – 10:00 PM
  with a "holiday hours may differ" note linking to the phone number.
- **Contact & location** — shop address card with "Get directions" button
  (Google Maps), phone card, "Getting here" MTR/bus info, and an embedded
  Google Map iframe.
- **Sticky footer** with brand, contact info, and quick links — always pinned
  to the bottom of the viewport.
- **Hardened corners** (4px global radius) for a less templated, more
  editorial feel.

---

## 🛠 Tech stack

| Layer       | Choice                                |
| ----------- | ------------------------------------- |
| Framework   | Next.js 16 (App Router)               |
| Language    | TypeScript 5                          |
| Styling     | Tailwind CSS 4 + shadcn/ui primitives |
| Icons       | lucide-react                          |
| Maps        | Google Maps embed (iframe)            |
| Reviews     | Google Places API (Place Details)     |
| Deployment  | Vercel                                |

---

## 🚀 Quick start (local dev)

```bash
# 1. Install dependencies (use whichever you prefer)
bun install
# or: npm install / pnpm install / yarn install

# 2. Copy env example and add your Google credentials (optional — the site
#    works without them, but reviews will show sample data)
cp .env.example .env

# 3. Run the dev server
bun run dev
# or: npm run dev / pnpm dev / yarn dev

# 4. Open http://localhost:3000
```

---

## 🔑 Environment variables

| Variable                   | Required? | Description                                                                 |
| -------------------------- | --------- | --------------------------------------------------------------------------- |
| `GOOGLE_PLACES_API_KEY`    | Optional  | Google Places API key. Without it, the reviews section shows sample data. |
| `GOOGLE_PLACE_ID`          | Optional  | The Place ID for CN Square on Google Maps. Required for live reviews.      |

### How to get them

1. **Enable the Places API** in your Google Cloud project:
   <https://console.cloud.google.com/google/maps-apis/enable>
2. **Create an API key** under *APIs & Services → Credentials*. Restrict it to
   the Places API and your production domain.
3. **Find your Place ID** using the Place ID finder:
   <https://developers.google.com/maps/documentation/places/web-service/place-id>
   (Search "CN Square 503 Nathan Road Mong Kok".)
4. Add both values to `.env` locally, and to your Vercel project settings
   (Project → Settings → Environment Variables) for production.

The reviews route (`src/app/api/reviews/route.ts`) is cached for **1 hour** via
Next.js's `revalidate` config, so even on a free Vercel plan you'll stay well
under the Google Places API free tier.

---

## 🌐 Deployment to Vercel

This project is a standard Next.js app — Vercel auto-detects the framework.

### Option A: One-click via Vercel dashboard

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the repo.
3. Framework preset should auto-detect as **Next.js** — leave defaults.
4. Add `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` under *Environment
   Variables* (optional but recommended).
5. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

### Build commands

| Script         | What it does                       |
| -------------- | ---------------------------------- |
| `bun run dev`  | Start the dev server on port 3000  |
| `bun run build`| Production build                   |
| `bun run start`| Run the production build locally   |
| `bun run lint` | ESLint check                       |

---

## 📁 Project structure

```
.
├── public/
│   ├── store/                # Store interior photos (WebP)
│   ├── logo.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── reviews/route.ts   # Google Places API integration
│   │   ├── globals.css            # Tailwind + design tokens
│   │   ├── layout.tsx
│   │   └── page.tsx               # Page composition
│   ├── components/
│   │   ├── site/                  # CN Square-specific components
│   │   │   ├── about.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── google-logo.tsx    # Inline Google "G" SVG
│   │   │   ├── hero.tsx
│   │   │   ├── hours.tsx
│   │   │   ├── language-provider.tsx
│   │   │   ├── language-selector.tsx
│   │   │   ├── products.tsx
│   │   │   ├── reviews.tsx
│   │   │   ├── site-footer.tsx
│   │   │   └── site-header.tsx
│   │   └── ui/                    # shadcn/ui primitives
│   └── lib/
│       ├── i18n.ts                # Bilingual dictionary (EN / zh-HK)
│       └── utils.ts
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🌍 Internationalisation

All user-facing copy lives in `src/lib/i18n.ts` as a typed dictionary with two
locales: `en` and `zh-HK` (Traditional Hong Kong Cantonese). To add a new
locale:

1. Add the locale code to the `Locale` union type.
2. Add the locale to the `LOCALES` array (used by the language picker).
3. Add a new entry to the `DICT` record with translations for every key.
4. Add a button in `language-selector.tsx` and `site-header.tsx` for the new
   locale.

The `LanguageProvider` reads/writes the chosen locale to `localStorage` under
the `cn-square-locale` key and keeps `<html lang>` in sync.

---

## 📝 Updating the store info

Most facts about the store are concentrated in `src/lib/i18n.ts` for easy
editing — address, phone, hours, product categories, about copy, etc. The
reviews count and rating come from Google once your API key is set; until then
they default to `179` and `4.7` in `src/app/api/reviews/route.ts` (`FALLBACK`
constant).

| What to change        | Where                                                      |
| --------------------- | ---------------------------------------------------------- |
| Address / phone       | `src/lib/i18n.ts` — `heroAddressValue`, `contactAddress`   |
| Business hours        | `src/lib/i18n.ts` — `days`, `openTime`, `closeTime`        |
| Product categories    | `src/components/site/products.tsx`                         |
| Store photos          | `public/store/` (replace files, keep filenames)            |
| Reviews count/rating  | Auto from Google Places API, or `FALLBACK` in `route.ts`   |
| Sample review text    | `src/app/api/reviews/route.ts` — `FALLBACK.reviews`        |

---

## 📄 License

This project is provided to CN Square for their storefront use. Store photos
are property of CN Square. The Google "G" logo is a trademark of Google LLC
and is used here only to indicate the source of the reviews.
