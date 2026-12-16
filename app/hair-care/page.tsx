import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Hair Care Products: Shampoo, Hair Oil, Heat Protectant & Treatments | Bellezza Beauty",
  description: "Shop honest hair care picks \u2014 sulfate-free shampoo, conditioner, argan hair oil, anti-frizz serum, heat protectant spray, and leave-in treatments for dry or damaged-feeling hair.",
  path: "/hair-care",
  image: "/images/category-hair-care.svg",
});

const INTRO = "Healthy-looking hair starts with a wash day that suits your hair type. If your hair feels dry, brittle, or over-processed from color and heat styling, a sulfate-free shampoo and a conditioning treatment are the foundation. From there, the right finishing products make the difference: a lightweight argan hair oil for shine, an anti-frizz serum for humidity, and a heat protectant spray before every blow-dry, flat iron, or curling iron session.\n\nBelow you will find the hair care products readers search for most, including bond-building leave-in treatments for bleached or damaged-feeling hair and smoothing sprays for a glossy at-home blowout. Each product page explains who it is for, how much to use, and how it fits into a routine \u2014 because using the right amount in the right order matters as much as the product itself. Explore the picks by type, read the related hair care guides, and build a routine that leaves your hair softer, smoother, and easier to style, wash after wash.";

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "hair-care")!;
  const articles = getArticlesByCategory("hair-care");
  return <CategoryHub category={category} articles={articles} intro={INTRO} />;
}
