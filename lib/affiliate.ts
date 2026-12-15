/**
 * Bellezza Beauty — affiliate configuration (SINGLE SOURCE OF TRUTH)
 * =====================================================================
 * This is the ONLY file to edit when an affiliate approval arrives.
 * Full plain-language instructions: AFFILIATE_SETUP.md (project root).
 *
 * HOW IT WORKS
 * ------------
 * Every product slot below starts with `platform: ""` and `url: ""`.
 * While `url` is empty the site shows a premium "Link coming soon"
 * state — no dead link, no fake link, no invented price.
 *
 * When a platform approves Bellezza Beauty and gives you a real
 * affiliate link for a product:
 *   1. Paste that exact link into the product's `url` field.
 *   2. Set the product's `platform` to the platform id
 *      ("amazon" | "awin" | "cj" | "rakuten" | "impact").
 *   3. Optionally rename `name` / rewrite `blurb` to match the real
 *      product — keep it honest, never claim testing that did not happen.
 *   4. Save, commit, deploy. The "Check Price" button goes live
 *      automatically with rel="sponsored nofollow noopener noreferrer".
 *
 * NEVER invent an affiliate URL, tracking ID, price, rating or review.
 * Only paste links copied from the approved platform dashboard.
 */

export type AffiliatePlatformId = "amazon" | "awin" | "cj" | "rakuten" | "impact";

export type AffiliateCategory = "skincare" | "hair-care" | "fragrance" | "personal-care";

export interface AffiliatePlatform {
  id: AffiliatePlatformId;
  name: string;
  /** Paste the real tracking / publisher / store ID here after approval. Empty = not approved yet. */
  trackingId: string;
  /** Plain status note for the owner. Update as approvals land. */
  status: string;
}

export interface AffiliateProduct {
  /** Stable slot id — do not rename once links/tracking use it. */
  id: string;
  category: AffiliateCategory;
  /** Generic product type for now; rename to the real product when a link is added. */
  name: string;
  /** Honest guidance on what to look for. No fake testing claims, no prices, no ratings. */
  blurb: string;
  /** Platform id once approved ("amazon" | "awin" | "cj" | "rakuten" | "impact"). Empty = none yet. */
  platform: AffiliatePlatformId | "";
  /** Real affiliate URL copied from the platform dashboard. Empty = button stays "Link coming soon". */
  url: string;
}

export const AFFILIATE_PLATFORMS: AffiliatePlatform[] = [
  {
    id: "amazon",
    name: "Amazon Associates",
    trackingId: "",
    status: "Not applied yet — the owner must complete the Amazon Associates application himself (Amazon does not allow an AI agent to apply).",
  },
  {
    id: "awin",
    name: "Awin",
    trackingId: "",
    status: "Application submitted, under review. No publisher ID or links yet.",
  },
  {
    id: "cj",
    name: "CJ Affiliate",
    trackingId: "",
    status: "Publisher account created (ID 8153444); tax form + payment details still to be added by the owner before activation. No advertiser links yet.",
  },
  {
    id: "rakuten",
    name: "Rakuten Advertising",
    trackingId: "",
    status: "Publisher account created (SID 4791356); tax declaration signature + payment method still to be added by the owner. No advertiser links yet.",
  },
  {
    id: "impact",
    name: "Impact",
    trackingId: "",
    status: "Existing account, application incomplete. No links yet.",
  },
];

export const AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  // ---- Skincare -------------------------------------------------------
  {
    id: "skincare-gentle-cleanser",
    category: "skincare",
    name: "Gentle Foaming Cleanser",
    blurb:
      "Look for a low-pH, fragrance-free formula that cleans without leaving skin tight or squeaky. A good first step for most morning and evening routines.",
    platform: "",
    url: "",
  },
  {
    id: "skincare-vitamin-c-serum",
    category: "skincare",
    name: "Vitamin C Serum",
    blurb:
      "Choose a serum that states its vitamin C form and strength on the label, in opaque or airless packaging. Introduce it slowly and use sunscreen during the day.",
    platform: "",
    url: "",
  },
  {
    id: "skincare-moisturizer",
    category: "skincare",
    name: "Daily Moisturizer for Your Skin Type",
    blurb:
      "Gel textures usually suit oily skin, while richer creams with ceramides suit dry skin. Match the texture to your skin instead of chasing trends.",
    platform: "",
    url: "",
  },
  {
    id: "skincare-sunscreen-spf",
    category: "skincare",
    name: "Broad-Spectrum Sunscreen SPF 30+",
    blurb:
      "The most important morning step. Pick a broad-spectrum SPF 30 or higher you will actually wear every day, and reapply when you are outdoors.",
    platform: "",
    url: "",
  },

  // ---- Hair Care ------------------------------------------------------
  {
    id: "hair-sulfate-free-shampoo",
    category: "hair-care",
    name: "Sulfate-Free Shampoo",
    blurb:
      "A gentler wash for dry, curly, or color-treated hair. Focus shampoo on the scalp and let the rinse clean the lengths.",
    platform: "",
    url: "",
  },
  {
    id: "hair-conditioner",
    category: "hair-care",
    name: "Moisturizing Conditioner",
    blurb:
      "Apply from mid-lengths to ends, not the scalp. Fine hair usually does better with lightweight formulas; coarse hair can handle richer ones.",
    platform: "",
    url: "",
  },
  {
    id: "hair-oil",
    category: "hair-care",
    name: "Lightweight Hair Oil",
    blurb:
      "A few drops on damp or dry ends can reduce the look of frizz and add shine. Start with less than you think you need — a little goes a long way.",
    platform: "",
    url: "",
  },
  {
    id: "hair-serum",
    category: "hair-care",
    name: "Leave-In Hair Serum",
    blurb:
      "Serums coat the strand for smoothness and shine rather than feeding the hair. Choose one matched to your hair thickness so it does not weigh hair down.",
    platform: "",
    url: "",
  },

  // ---- Fragrance ------------------------------------------------------
  {
    id: "fragrance-edp-floral",
    category: "fragrance",
    name: "Eau de Parfum — Floral",
    blurb:
      "Eau de parfum typically carries a higher fragrance concentration than eau de toilette, so it tends to last longer. Test on skin, not just on a paper strip.",
    platform: "",
    url: "",
  },
  {
    id: "fragrance-edt-fresh",
    category: "fragrance",
    name: "Eau de Toilette — Fresh & Clean",
    blurb:
      "A lighter concentration that suits daytime, warm weather, and close settings like an office. Reapply lightly rather than overspraying in the morning.",
    platform: "",
    url: "",
  },
  {
    id: "fragrance-discovery-set",
    category: "fragrance",
    name: "Fragrance Discovery Set",
    blurb:
      "A sample set is the safest way to learn what you like before committing to a full bottle. Wear each scent for a full day before deciding.",
    platform: "",
    url: "",
  },
  {
    id: "fragrance-travel-spray",
    category: "fragrance",
    name: "Travel-Size Perfume Spray",
    blurb:
      "A small spray makes it easy to refresh scent during the day and to test a fragrance properly before buying a larger bottle.",
    platform: "",
    url: "",
  },

  // ---- Personal Care --------------------------------------------------
  {
    id: "personal-gentle-body-wash",
    category: "personal-care",
    name: "Gentle Body Wash",
    blurb:
      "Look for a mild, pH-balanced wash that cleans without stripping. If your skin is sensitive, fragrance-free options are usually the safer starting point.",
    platform: "",
    url: "",
  },
  {
    id: "personal-body-lotion",
    category: "personal-care",
    name: "Daily Body Lotion",
    blurb:
      "Apply after showering while skin is still slightly damp to help lock in moisture. Fragrance-free formulas suit sensitive skin best.",
    platform: "",
    url: "",
  },
  {
    id: "personal-hand-cream",
    category: "personal-care",
    name: "Nourishing Hand Cream",
    blurb:
      "Keep one where you will actually use it — by the sink or in your bag. Ingredients like glycerin and shea butter help with everyday dryness.",
    platform: "",
    url: "",
  },
  {
    id: "personal-lip-balm-spf",
    category: "personal-care",
    name: "Lip Balm with SPF",
    blurb:
      "Lips need sun protection too. An SPF lip balm is an easy daily habit, especially outdoors — reapply after eating and drinking.",
    platform: "",
    url: "",
  },
];

/** True only when a real affiliate URL has been pasted in. */
export function isAffiliateLive(product: AffiliateProduct): boolean {
  return product.url.trim().length > 0;
}

/** All product slots for a category (live and coming-soon). */
export function productsByCategory(category: AffiliateCategory): AffiliateProduct[] {
  return AFFILIATE_PRODUCTS.filter((p) => p.category === category);
}

/** Only the products in a category whose affiliate link is live. */
export function liveProductsByCategory(category: AffiliateCategory): AffiliateProduct[] {
  return productsByCategory(category).filter(isAffiliateLive);
}

/** Display name for a platform id, e.g. "cj" -> "CJ Affiliate". */
export function platformName(id: AffiliatePlatformId | ""): string {
  return AFFILIATE_PLATFORMS.find((p) => p.id === id)?.name ?? "";
}
