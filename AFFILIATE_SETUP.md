# Bellezza Beauty — Affiliate Setup Guide

The site is fully set up for affiliate marketing. **No affiliate approval or
real affiliate link exists yet**, so every product button currently shows a
premium **"Link coming soon"** state. Nothing is fake: no invented links,
prices, ratings, or reviews anywhere on the site.

When an approval arrives, adding links takes about a minute per product.
You only ever edit **one file**: `lib/affiliate.ts`.

---

## Where the affiliate sections appear

- **Every article page** (`/blog/<slug>`) — a "Shop the Routine" section
  matched to the article's category (skincare / hair-care / fragrance /
  personal-care), with the affiliate disclosure shown before the first button.
- **/reviews** — "Recommended Picks" (skincare + hair care).
- **/buying-guides** — "Recommended Picks" (all four categories).
- **/comparisons** — "Recommended Picks" (fragrance + hair care).

Each section shows product-type cards (e.g. "Gentle Foaming Cleanser",
"Vitamin C Serum") with honest "what to look for" guidance. There are
4 product slots per category, 16 in total, defined in `lib/affiliate.ts`.

## How to make a button go live (when a link arrives)

1. Open `lib/affiliate.ts` and find the product slot, for example:

   ```ts
   {
     id: "skincare-vitamin-c-serum",
     category: "skincare",
     name: "Vitamin C Serum",
     blurb: "Choose a serum that states its vitamin C form…",
     platform: "",
     url: "",
   }
   ```

2. Paste the **real affiliate link copied from the platform dashboard**
   into `url`, and set `platform` to one of:
   `"amazon"`, `"awin"`, `"cj"`, `"rakuten"`, `"impact"`.

   ```ts
   platform: "amazon",
   url: "https://www.amazon.com/dp/…?tag=YOUR-REAL-TAG",
   ```

   (Example shape only — never type a link from memory; always copy it
   from the approved account so the tracking ID is correct.)

3. Optionally rename `name` to the real product and adjust `blurb` to match
   it. Keep it honest: never claim the product was tested if it was not,
   and never add a price or rating unless it is verified and kept current
   (safest is to show no price — the button already says "Check Price" and
   the retailer page shows the live price).

4. Save, commit, and deploy. The button automatically becomes a live
   **"Check Price"** button with
   `rel="sponsored nofollow noopener noreferrer"`, opens in a new tab,
   shows a "via <Platform>" badge on the card, and fires a Google Analytics
   `affiliate_click` event (with platform + product) **if** GA is installed.
   No analytics ID is built in — the tracking is a no-op until GA exists.

5. Also fill in the platform's `trackingId` and update its `status` note in
   the `AFFILIATE_PLATFORMS` list at the top of the same file, so the record
   stays accurate.

To add **more** products, copy any product block, give it a new unique `id`,
the right `category`, and paste its link the same way. To remove a product,
delete its block. Empty `url` always means "Link coming soon" — that is the
safe default for anything not yet approved.

## Disclosure rules (already built in — keep them)

- Every page with affiliate buttons shows the disclosure notice **before**
  the first button, and the full policy lives at `/affiliate-disclosure`.
- Never remove or hide the disclosure. US (FTC) rules require a clear,
  unavoidable disclosure near affiliate links — the current placement
  satisfies this.
- Social posts/pins that lead to affiliate pages should also carry a short
  disclosure (already in the Pinterest/Instagram/Facebook bios).

## Pinterest rule (important — ban risk)

**Never put a direct affiliate link on a Pinterest pin.** Pinterest can
restrict or ban accounts for direct affiliate links on pins.

Always do it this way instead:

> **Pin → Bellezza Beauty article page → affiliate "Check Price" button**

Link the pin to the relevant article on this site; the affiliate link lives
on the article page, inside the "Shop the Routine" section, with its
disclosure. Keep affiliate-driven pins to at most about 1 in 3 pins.

## Current platform status (as of 2026-12-15)

| Platform | Status | Next step |
| --- | --- | --- |
| Amazon Associates | Not applied — Amazon does not allow an AI agent to apply | Owner applies himself; try store ID `bellezzabeauty` |
| Awin | Application submitted, under review | Wait for the decision email, then add links |
| CJ Affiliate | Publisher ID 8153444, onboarding 4/6 | Owner adds tax form + payment details, then activates |
| Rakuten Advertising | SID 4791356, onboarding complete | Owner signs tax declaration + adds payment method |
| Impact | Existing account, application incomplete | Finish the application, then apply to brands |

No platform above has approved advertiser links yet, which is why every
`url` in `lib/affiliate.ts` is empty. As each approval lands, paste links in
as described above and that platform's buttons go live on the next deploy.
