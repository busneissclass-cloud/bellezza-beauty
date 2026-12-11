# Bellezza Beauty — Implementation Plan

**Brand:** Bellezza Beauty — premium, trustworthy, modern, elegant, research-driven beauty publication for the United States.
**Tagline:** "Discover Your Beauty. Make Every Choice Count."
**Stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + React 19 + Lucide icons + `next/font/google` (Playfair Display + Inter) + `next/image`.
**Site URL (PLACEHOLDER — domain not yet owned/confirmed):** https://www.bellezzabeauty.com
**Published date for all 10 launch articles:** 2026-12-11.

## Stage 0 — Plan (this file)
Done. Stages below are executed in order.

## Stage 1 — Scaffold
- `package.json` (Next 15.5, React 19, Tailwind 4, lucide-react), `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `README.md`.
- Directory layout: `app/` (routes), `components/`, `lib/` (site config + article data), `public/images/` (local SVG editorial cover art — no hotlinked stock, no fake product photos).

## Stage 2 — Design system + layout + homepage
- `app/globals.css`: Tailwind 4 `@theme` tokens for the exact palette (bg #F7F3EE, secondary bg #E8DDD2, accent #B69B83, secondary accent #65705B, text #292522, secondary text #77716B, card #FFFFFF, border #EAE3DB), Playfair Display headings / Inter body.
- `components/Header.tsx` (sticky, nav, category dropdown, search, mobile nav), `components/Footer.tsx` (real social links: Pinterest, Instagram, Facebook Page), `components/NewsletterForm.tsx` (integration-ready, honest "not yet connected" state), `components/ArticleCard.tsx`, `components/Breadcrumbs.tsx`, `components/JsonLd.tsx`.
- `app/layout.tsx`: root layout, metadata defaults, Organization + WebSite JSON-LD.
- `app/page.tsx`: homepage in the specified section order (hero → featured categories → Editor's Picks → latest articles → product reviews → buying guides → newsletter → trust → footer).

## Stage 3 — All pages
- Core: `/about`, `/contact`, `/blog`, `/search`, `/skincare`, `/hair-care`, `/fragrance`, `/personal-care`, `/reviews`, `/comparisons`, `/buying-guides`.
- Trust/legal: `/editorial-policy`, `/affiliate-disclosure`, `/privacy-policy`, `/terms`, `/cookie-policy` — accurate, editable policy text; no invented address, legal identity, or contact details (placeholders clearly marked).
- Utility: `app/not-found.tsx` (custom 404), `app/sitemap/page.tsx` (HTML sitemap), `app/blog/[slug]/page.tsx` (dynamic article pages with TOC, author, dates, reading time, related articles, FAQ, Article/BlogPosting + FAQPage JSON-LD).
- Every page: unique title + meta description + canonical + H1 + logical headings + internal links + breadcrumbs where appropriate + mobile-responsive.

## Stage 4 — Ten articles (`lib/articles.ts`, typed, editable without touching page structure)
1. `how-to-build-a-simple-skincare-routine-for-beginners` — Skincare
2. `skincare-ingredients-explained-retinol-niacinamide-hyaluronic-acid` — Skincare
3. `how-to-choose-a-moisturizer-for-your-skin-type` — Skincare
4. `best-skincare-products-for-a-simple-morning-routine` — Skincare (framed as what to look for; no fake tested picks)
5. `how-to-build-a-hair-care-routine-for-healthy-looking-hair` — Hair Care
6. `hair-oil-vs-hair-serum-whats-the-difference` — Hair Care (also a comparison entry)
7. `how-to-choose-shampoo-and-conditioner-for-your-hair-type` — Hair Care
8. `eau-de-parfum-vs-eau-de-toilette-whats-the-difference` — Fragrance (also a comparison entry)
9. `how-to-choose-a-perfume-that-matches-your-preferences` — Fragrance
10. `how-to-build-a-simple-personal-care-routine` — Personal Care

Each article: SEO title, slug, primary + secondary + long-tail keywords + search intent (keyword-intent note in data, never visible keyword stuffing), meta description, H1, intro, table of contents, H2/H3 sections, featured image + alt text, author, published/updated dates, reading time, related articles, category, internal links, external authoritative references (aad.org, ncbi.nlm.nih.gov, fda.gov — section/homepage-level URLs only where an exact article URL cannot be verified), FAQ where useful.
Rules: ~900–1,500 words each, original and genuinely useful, no keyword stuffing, no fabricated statistics, no fake testing/reviews/ratings, no invented prices or affiliate links, no placeholder text, no lorem ipsum, American English.

## Stage 5 — Technical SEO
- `app/sitemap.ts` (XML, canonical indexable URLs only), `app/robots.ts` (allow all + sitemap ref), canonical tags via `metadata.alternates.canonical`, Open Graph + Twitter metadata, Organization/WebSite/BreadcrumbList/Article/FAQPage JSON-LD, semantic HTML, mobile-first, `metadata` per page, `generateStaticParams` for articles.

## Stage 6 — Affiliate / newsletter / social components
- `components/affiliate/`: `ProductCard`, `ComparisonTable`, `AffiliateCTA`, `DisclosureNotice`, `ProsCons`. Configurable URLs default to empty/disabled: with no affiliate URL configured they render as educational guidance with no link (never a fake link). `rel="sponsored nofollow"` on any future affiliate link. No cloaking.
- Affiliate status (honest, on the disclosure page and in the report): **no affiliate program approval exists yet — Awin application was rejected 2026-12-11.** Amazon Associates, Impact, CJ named only as "supported when approved".
- `components/AdSlot.tsx`: renders nothing until configured (no fake ads). Sponsored-content disclosure framework in Editorial Policy.
- Newsletter + contact forms: client-side validation, clear "not yet connected — provider/backend required" state, nothing stored, no fake success.

## Stage 7 — Build + QA
- `npm run build` must pass with zero errors; fix all errors found.
- `npm run start` + curl-check every route (200; 404 page returns 404), `sitemap.xml`, `robots.txt`; check internal links, duplicate titles, console/build errors.
- Lighthouse: report real numbers only if measurable in this environment; otherwise state "not measured".

## Stage 8 — Final report + deployment instructions
- `FINAL_REPORT.md`: completed pages, completed articles, SEO checklist, internal linking map, build/QA results (real, measured), accessibility findings, deployment status (NOT deployed — local build only), missing credentials/integrations, Search Console + GA4 setup instructions, future SEO action plan, exact GitHub → Vercel deployment steps.
- `git init` + initial commit. Do NOT deploy to Vercel/GitHub (no credentials).

## Placeholders the owner must still provide
- Real domain (currently https://www.bellezzabeauty.com placeholder)
- Affiliate program approvals + affiliate URLs (Awin rejected 2026-12-11; Amazon Associates / Impact / CJ not applied for)
- Newsletter provider (e.g. ConvertKit / Mailchimp) API key + list ID
- Google Analytics 4 measurement ID + Google Search Console verification token
- Contact-form backend (e.g. Formspree / Resend) endpoint
- Business address / legal identity / contact email for legal pages
- Real product photography (current cover art is palette-matched abstract SVG editorial art, clearly not product photos)
