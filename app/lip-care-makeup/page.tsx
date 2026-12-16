import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Lip Care & Makeup: Lip Mask, Lip Oil, Mascara, Blush & Setting Spray | Bellezza Beauty",
  description: "Shop honest lip care and makeup picks \u2014 overnight lip sleeping mask, lip balm for chapped lips, tinted lip oil, lengthening mascara, liquid blush, and setting spray.",
  path: "/lip-care-makeup",
  image: "/images/category-lip-care-makeup.svg",
});

const INTRO = "Great everyday makeup starts with comfortable lips. An overnight lip sleeping mask rescues dry, flaky lips while you sleep, a simple petrolatum balm protects chapped lips through cold and windy days, and a tinted lip oil adds glossy color without the sticky feel of traditional gloss. From there, a few well-chosen makeup staples do the heavy lifting: a lengthening mascara for defined lashes, a liquid blush for a natural flush, and a setting spray so it all lasts past midday.\n\nOur lip care and makeup picks focus on products that are easy to use and hard to get wrong, whether you wear a full face or just mascara and lip oil. Every product page explains who it suits, how to apply it, and honest answers about wear time, shade payoff, and reapplication. Browse by type below, pair the picks with our guides, and build a small makeup bag of products you will actually finish.";

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "lip-care-makeup")!;
  const articles = getArticlesByCategory("lip-care-makeup");
  return <CategoryHub category={category} articles={articles} intro={INTRO} />;
}
