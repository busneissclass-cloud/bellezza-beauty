import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { productsByCategory } from "@/lib/products";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import ProductCard from "@/components/affiliate/ProductCard";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Beauty Buying Guides | Bellezza Beauty",
  description:
    "Step-by-step beauty buying guides: how to choose a moisturizer, shampoo and conditioner, a hot air brush, mascara for sensitive eyes, and more.",
  path: "/buying-guides",
});

const guideSlugs = [
  "how-to-choose-a-moisturizer-for-your-skin-type",
  "how-to-choose-shampoo-and-conditioner-for-your-hair-type",
  "how-to-choose-a-hot-air-brush-for-your-hair-type",
  "how-to-choose-a-mascara-for-sensitive-eyes",
  "how-to-choose-a-perfume-that-matches-your-preferences",
  "best-korean-skincare-routine-for-beginners",
];

const CATEGORY_SECTIONS = [
  { slug: "skincare", label: "Skincare" },
  { slug: "hair-care", label: "Hair Care" },
  { slug: "body-care", label: "Body Care" },
  { slug: "beauty-tools", label: "Beauty Tools" },
  { slug: "lip-care-makeup", label: "Lip Care & Makeup" },
];

export default function BuyingGuides() {
  const articles = guideSlugs.map((s) => allArticles.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Buying Guides" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">Beauty Buying Guides</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">
        Buying guides that help you choose before you spend. Each guide explains what to look for, which ingredients and features matter, and how to match a product to your skin, hair, or preferences — with no invented prices and no fake recommendations.
      </p>
      <div className="mt-6 max-w-3xl"><DisclosureNotice /></div>

      <section aria-labelledby="guides-articles-heading" className="mt-10">
        <h2 id="guides-articles-heading" className="font-display text-3xl">Step-by-Step Choosing Guides</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {CATEGORY_SECTIONS.map(({ slug, label }) => {
        const products = productsByCategory(slug).slice(0, 3);
        if (products.length === 0) return null;
        return (
          <section key={slug} aria-labelledby={`guides-${slug}-heading`} className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 id={`guides-${slug}-heading`} className="font-display text-3xl">{label} Products to Consider</h2>
              <Link href={`/${slug}`} className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">
                All {label} →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </section>
        );
      })}

      <p className="mt-10 text-sm text-muted">
        Compare two options side by side in our <Link href="/comparisons" className="font-semibold underline">Product Comparisons</Link>, or read individual guidance in <Link href="/reviews" className="font-semibold underline">Product Reviews</Link>.
      </p>
    </div>
  );
}
