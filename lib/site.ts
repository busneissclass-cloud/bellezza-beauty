export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bellezza-beauty-nine.vercel.app";
// NOTE: the site is live on the Vercel URL above. When the owner's custom
// domain is connected, set NEXT_PUBLIC_SITE_URL to that domain in Vercel
// (and redeploy) so canonical/sitemap/OG URLs switch over in one place.

export const SITE_NAME = "Bellezza Beauty";
export const SITE_TAGLINE = "Discover Your Beauty. Make Every Choice Count.";

export const SOCIAL = {
  pinterest: "https://www.pinterest.com/bellezza_beauty/",
  instagram: "https://www.instagram.com/bellezzabeauty_skincare/",
  facebook: "https://www.facebook.com/profile.php?id=61597624763208",
};

export interface Category {
  name: string;
  slug: string;
  href: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: Category[] = [
  {
    name: "Skincare",
    slug: "skincare",
    href: "/skincare",
    description:
      "Simple skincare routines, ingredients explained, and honest guidance on cleansers, serums, toner pads, sunscreen, and moisturizers for your skin type.",
    image: "/images/category-skincare.svg",
    imageAlt: "Abstract editorial artwork in warm beige and sage tones representing skincare",
  },
  {
    name: "Hair Care",
    slug: "hair-care",
    href: "/hair-care",
    description:
      "Hair care routines, shampoo and conditioner guidance, and clear comparisons of hair oils, serums, heat protectants, and leave-in treatments.",
    image: "/images/category-hair-care.svg",
    imageAlt: "Abstract editorial artwork in warm beige and sage tones representing hair care",
  },
  {
    name: "Body Care",
    slug: "body-care",
    href: "/body-care",
    description:
      "Body lotions, body wash, scrubs, hand cream, body mists, and fragrance — everyday body care and scent, explained simply.",
    image: "/images/category-body-care.svg",
    imageAlt: "Abstract editorial artwork in warm blush and gold tones representing body care and fragrance",
  },
  {
    name: "Beauty Tools",
    slug: "beauty-tools",
    href: "/beauty-tools",
    description:
      "Gua sha tools, cleansing brushes, hair dryer brushes, makeup brushes, silk pillowcases, and scalp care tools worth owning.",
    image: "/images/category-beauty-tools.svg",
    imageAlt: "Abstract editorial artwork in sage and cream tones representing beauty tools",
  },
  {
    name: "Lip Care & Makeup",
    slug: "lip-care-makeup",
    href: "/lip-care-makeup",
    description:
      "Lip masks, lip balms, tinted lip oils, mascara, blush, and setting spray — everyday makeup and lip care picks with honest guidance.",
    image: "/images/category-lip-care-makeup.svg",
    imageAlt: "Abstract editorial artwork in soft rose and gold tones representing lip care and makeup",
  },
];

export const AUTHOR = {
  name: "Bellezza Beauty Editorial Team",
  role: "Beauty Editors",
  bio: "The Bellezza Beauty editorial team researches skincare, hair care, body care, beauty tools, and lip care and makeup so readers can make informed, confident choices. We explain ingredients, routines, and products in plain language and clearly separate researched guidance from hands-on testing.",
};

export function canonical(path: string): string {
  return `${SITE_URL.replace(/\/$/, "")}${path}`;
}
