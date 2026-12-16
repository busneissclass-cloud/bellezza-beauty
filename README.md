# Nolysora

A premium beauty publication and affiliate-ready website for the United States.
**Tagline:** "Discover Your Beauty. Make Every Choice Count."

## Stack
Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + React 19 + Lucide icons + `next/font/google` (Playfair Display + Inter).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Configuration
Copy `.env.example` to `.env.local` and fill in values only when the owner provides them:
- `NEXT_PUBLIC_SITE_URL` — canonical site URL (defaults to the live https://bellezza-beauty-nine.vercel.app; set this to the custom domain in Vercel once it is connected)
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` — Google Analytics 4 (not set up yet)
- `NEXT_PUBLIC_GSC_VERIFICATION` — Google Search Console verification token (not set up yet)

## Content
Articles live in `lib/articles-skincare.ts`, `lib/articles-hair.ts`, and `lib/articles-fragrance-personal.ts` (typed data, editable without touching page structure). Pages live in `app/`. Shared components live in `components/` (affiliate components in `components/affiliate/`).

## Status — read before deploying
- **Not deployed.** Local build only. See `FINAL_REPORT.md` for deployment steps (GitHub → Vercel).
- **No affiliate program approval exists yet.** Awin rejected the application on 2026-12-11; Amazon Associates / Impact / CJ not yet applied for. All affiliate components render with no link until a real, verified affiliate URL is configured.
- **Newsletter and contact forms are not connected** to any backend. They validate input and show an honest "not yet connected" state.
- Cover art is palette-matched abstract SVG editorial art in `public/images/` — not product photography.

## Deploy
See `FINAL_REPORT.md` (deployment section) and `IMPLEMENTATION_PLAN.md`.
