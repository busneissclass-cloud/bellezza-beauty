import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Hair Care Guides & Advice | Bellezza Beauty",
  description: "Hair care that fits your hair type. Build a routine that keeps your hair looking healthy, choose the right shampoo and conditioner, and understand the difference between hair oil and hair serum.",
  path: "/hair-care",
});

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "hair-care")!;
  const intro = "Hair care that fits your hair type. Build a routine that keeps your hair looking healthy, choose the right shampoo and conditioner, and understand the difference between hair oil and hair serum.";
  const articles = getArticlesByCategory("hair-care");
  return (
    <CategoryHub category={category} articles={articles} intro={intro}>
      <p className="mt-8 max-w-3xl leading-relaxed text-muted">Our hair care guides cover the full routine: washing, conditioning, protecting, and choosing products. Start with the routine guide, then explore the comparisons and buying advice.</p>
    </CategoryHub>
  );
}
