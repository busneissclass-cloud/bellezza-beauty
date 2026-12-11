import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Skincare Guides & Advice | Bellezza Beauty",
  description: "Skincare, explained simply. Start with a routine that fits your skin, learn what the ingredients on the label actually do, and choose a moisturizer with confidence — no ten-step routines required.",
  path: "/skincare",
});

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "skincare")!;
  const intro = "Skincare, explained simply. Start with a routine that fits your skin, learn what the ingredients on the label actually do, and choose a moisturizer with confidence — no ten-step routines required.";
  const articles = getArticlesByCategory("skincare");
  return (
    <CategoryHub category={category} articles={articles} intro={intro}>
      <p className="mt-8 max-w-3xl leading-relaxed text-muted">Our skincare guides focus on the fundamentals: a simple routine, the ingredients that matter, and how to choose products for your skin type. Every article links to the next step, so you can build your knowledge one guide at a time.</p>
    </CategoryHub>
  );
}
