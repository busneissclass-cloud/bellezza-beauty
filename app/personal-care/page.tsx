import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Personal Care Guides & Advice | Bellezza Beauty",
  description: "Everyday personal care, kept simple. A short daily routine for body, skin, hair, and grooming — plus the weekly habits that keep it all working.",
  path: "/personal-care",
});

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "personal-care")!;
  const intro = "Everyday personal care, kept simple. A short daily routine for body, skin, hair, and grooming — plus the weekly habits that keep it all working.";
  const articles = getArticlesByCategory("personal-care");
  return (
    <CategoryHub category={category} articles={articles} intro={intro}>
      <p className="mt-8 max-w-3xl leading-relaxed text-muted">Personal care is the foundation of every other routine. This hub brings together our simplest guides, and links out to the skincare, hair care, and fragrance guides when you want more detail.</p>
    </CategoryHub>
  );
}
