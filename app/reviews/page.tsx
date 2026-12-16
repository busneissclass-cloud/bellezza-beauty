import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { productsByCategory } from "@/lib/products";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import ProductCard from "@/components/affiliate/ProductCard";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Product Reviews | Bellezza Beauty",
  description:
    "Honest Bellezza Beauty product guidance across skincare, hair care, body care, beauty tools, and lip care & makeup — what to look for and what to skip, with no invented ratings.",
  path: "/reviews",
});

const reviewSlugs = [
  "best-korean-skincare-routine-for-beginners",
  "how-to-choose-a-moisturizer-for-your-skin-type",
  "how-to-choose-a-hot-air-brush-for-your-hair-type",
  "how-to-choose-a-mascara-for-sensitive-eyes",
];

const CATEGORY_SECTIONS = [
  { slug: "skincare", label: "Skincare" },
  { slug: "hair-care", label: "Hair Care" },
  { slug: "body-care", label: "Body Care" },
  { slug: "beauty-tools", label: "Beauty Tools" },
  { slug: "lip-care-makeup", label: "Lip Care & Makeup" },
];

export default function Reviews() {
  const articles = reviewSlugs.map((s) => allArticles.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Product Reviews" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">Product Reviews</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">
        Honest editorial guidance on choosing beauty products. For every product below we explain who it suits, how to use it, and what to check before you buy — and we are explicit about what we have and have not tested. We never publish fake reviews, fabricated ratings, or invented test results.
      </p>
      <div className="mt-6 max-w-3xl"><DisclosureNotice /></div>

      {CATEGORY_SECTIONS.map(({ slug, label }) => {
        const products = productsByCategory(slug).slice(0, 4);
        if (products.length === 0) return null;
        return (
          <section key={slug} aria-labelledby={`reviews-${slug}-heading`} className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 id={`reviews-${slug}-heading`} className="font-display text-3xl">{label} Picks</h2>
              <Link href={`/${slug}`} className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">
                All {label} →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </section>
        );
      })}

      <section aria-labelledby="reviews-guides-heading" className="mt-14">
        <h2 id="reviews-guides-heading" className="font-display text-3xl">Choosing Guidance From Our Editors</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted">
          The guides behind the picks — routines and choosing advice that explain what matters before you spend anything.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <p className="mt-10 text-sm text-muted">
        Looking for step-by-step choosing help? See our <Link href="/buying-guides" className="font-semibold underline">Buying Guides</Link> and <Link href="/comparisons" className="font-semibold underline">Product Comparisons</Link>.
      </p>
    </div>
  );
}
