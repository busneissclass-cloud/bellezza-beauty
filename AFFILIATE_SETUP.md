# Bellezza Beauty — Affiliate Setup Guide

Every product the site features lives in **one file**: `lib/products.ts`.
Each product has an `affiliate_link` field that starts empty (`""`).
While it is empty, that product's gold **"Check Price on Amazon"** button
renders disabled — muted gold and not clickable. Nothing is fake: no
invented links, prices, or review claims anywhere on the site.

When you have your own affiliate short link for a product, making its
button live takes about a minute.

---

## Where products appear

- **Category pages** — `/skincare`, `/hair-care`, `/body-care`,
  `/beauty-tools`, `/lip-care-makeup` — a filterable product grid
  (sub-category chips) plus related blog guides.
- **Product pages** — `/<category>/<slug>`, e.g.
  `/skincare/cerave-hydrating-facial-cleanser` — benefits, how to use,
  who it is for, FAQs, and related products.
- **Article pages, /reviews, /buying-guides, /comparisons** — product
  sections matched to the page's category.

Fragrance and Personal Care merged into **Body Care**: `/fragrance` and
`/personal-care` permanently redirect (301) to `/body-care`.

## How to make a button go live

1. Open `lib/products.ts` and find the product, for example:

   ```ts
   {
     slug: "cerave-hydrating-facial-cleanser",
     name: "Hydrating Facial Cleanser",
     brand: "CeraVe",
     category: "skincare",
     subcategory: "Cleansers",
     ...
     affiliate_link: "",
   }
   ```

2. Paste **your own affiliate short link, copied from your approved
   account**, into `affiliate_link`:

   ```ts
   affiliate_link: "https://amzn.to/your-own-short-link",
   ```

   (Example shape only — never type a link or tracking tag from memory;
   always copy it from your own account so the tracking is correct.
   Never invent a tag.)

3. Save, commit, and deploy. The button automatically becomes a live
   **"Check Price on Amazon"** button that opens in a new tab with
   `rel="nofollow sponsored noopener"`. Prices and availability are
   always shown on Amazon's own page — the site never displays a price,
   so nothing can go stale.

To **add a product**, copy any product block in `lib/products.ts`, give
it a unique `slug`, the right `category`, a `subcategory` from that
category's list in `SUBCATEGORIES`, honest copy (one benefit line,
3–4 benefit bullets, how to use, who it is for, 2–3 FAQs), and an
editorial SVG image in `public/images/products/` (abstract artwork,
no brand logos, never a retailer product photo). To **remove a
product**, delete its block. An empty `affiliate_link` always means the
button stays disabled — that is the safe default for anything without
a real link yet.

## Disclosure rules (already built in — keep them)

- Every page with affiliate buttons shows a short disclosure line above
  the product cards / next to the button, and the full policy lives at
  `/affiliate-disclosure`.
- Amazon Associates also requires the statement: *"As an Amazon
  Associate I earn from qualifying purchases."* Keep it on the
  disclosure page (and site footer) once links go live.
- Never remove or hide the disclosure. US (FTC) rules require a clear,
  unavoidable disclosure near affiliate links — the current placement
  satisfies this.
- Social posts and pins that lead to affiliate pages should also carry
  a short disclosure (already in the Pinterest/Instagram/Facebook bios).

## Pinterest rule (important — ban risk)

**Never put a direct affiliate link on a Pinterest pin.** Pinterest can
restrict or ban accounts for direct affiliate links on pins.

Always do it this way instead:

> **Pin → Bellezza Beauty product or article page → "Check Price on
> Amazon" button**

The Save button on every product card and product page already follows
this rule: the pin links to the Bellezza Beauty product page, and the
affiliate link lives on that page, next to its disclosure. When you
create pins yourself, link them to the product or article page — never
to Amazon. Keep affiliate-driven pins to at most about 1 in 3 pins.

## Honest-copy rules

- Exact product name and brand; no invented prices, review counts, or
  sales claims.
- No medical, hair-growth, or guaranteed-results claims. Use
  "healthy-looking", "helps skin look…", "results vary" language.
- Never claim a product was tested if it was not.
