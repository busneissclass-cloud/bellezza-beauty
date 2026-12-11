import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Fragrance Guides & Advice | Bellezza Beauty",
  description: "Fragrance, explained without the jargon. Learn how perfume concentrations work, how to choose a scent that matches your preferences, and how to test before you buy.",
  path: "/fragrance",
});

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "fragrance")!;
  const intro = "Fragrance, explained without the jargon. Learn how perfume concentrations work, how to choose a scent that matches your preferences, and how to test before you buy.";
  const articles = getArticlesByCategory("fragrance");
  return (
    <CategoryHub category={category} articles={articles} intro={intro}>
      <p className="mt-8 max-w-3xl leading-relaxed text-muted">Our fragrance guides help you choose with confidence: understand eau de parfum versus eau de toilette, learn the fragrance families, and find a scent you will actually enjoy wearing.</p>
    </CategoryHub>
  );
}
