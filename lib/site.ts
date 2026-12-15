export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bellezza-beauty-nine.vercel.app";
// NOTE: https://www.bellezzabeauty.com is a PLACEHOLDER — the domain is not yet
// owned or confirmed by the owner. Update NEXT_PUBLIC_SITE_URL when it is.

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
  { name: "Skincare", slug: "skincare", href: "/skincare",
    description: "Simple, research-backed skincare routines, ingredients explained, and honest guidance on choosing products for your skin.",
    image: "/images/category-skincare.svg", imageAlt: "Abstract editorial artwork in warm beige and sage tones representing skincare" },
  { name: "Hair Care", slug: "hair-care", href: "/hair-care",
    description: "Hair care routines, shampoo and conditioner guidance, and clear comparisons of oils, serums, and styling care.",
    image: "/images/category-hair-care.svg", imageAlt: "Abstract editorial artwork in warm beige and sage tones representing hair care" },
  { name: "Fragrance", slug: "fragrance", href: "/fragrance",
    description: "Perfume concentrations explained, how to choose a fragrance, and how to wear scent with confidence.",
    image: "/images/category-fragrance.svg", imageAlt: "Abstract editorial artwork in warm beige and sage tones representing fragrance" },
  { name: "Personal Care", slug: "personal-care", href: "/personal-care",
    description: "Everyday personal care routines — simple, consistent habits that keep skin, hair, and body feeling cared for.",
    image: "/images/category-personal-care.svg", imageAlt: "Abstract editorial artwork in warm beige and sage tones representing personal care" },
];

export const AUTHOR = {
  name: "Bellezza Beauty Editorial Team",
  role: "Beauty Editors",
  bio: "The Bellezza Beauty editorial team researches skincare, hair care, fragrance, and personal care so readers can make informed, confident choices. We explain ingredients, routines, and products in plain language and clearly separate researched guidance from hands-on testing.",
};

export function canonical(path: string): string {
  return `${SITE_URL.replace(/\/$/, "")}${path}`;
}
