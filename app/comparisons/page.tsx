import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { productsByCategory } from "@/lib/products";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import ProductCard from "@/components/affiliate/ProductCard";
import ComparisonTable from "@/components/affiliate/ComparisonTable";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Product Comparisons | Bellezza Beauty",
  description:
    "Clear beauty comparisons: lip oil vs lip gloss vs lip balm, cleansing brush vs hands, hair oil vs hair serum, and eau de parfum vs eau de toilette.",
  path: "/comparisons",
});

const comparisonSlugs = [
  "lip-oil-vs-lip-gloss-vs-lip-balm-difference",
  "facial-cleansing-brush-vs-hands-what-to-know",
  "hair-oil-vs-hair-serum-whats-the-difference",
  "eau-de-parfum-vs-eau-de-toilette-whats-the-difference",
];

const PRODUCT_SECTIONS = [
  { slug: "beauty-tools", label: "Beauty Tools" },
  { slug: "lip-care-makeup", label: "Lip Care & Makeup" },
  { slug: "hair-care", label: "Hair Care" },
  { slug: "body-care", label: "Body Care" },
];

export default function Comparisons() {
  const articles = comparisonSlugs.map((s) => allArticles.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Product Comparisons" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">Product Comparisons</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">
        Side-by-side comparisons that answer one question: which option suits you? Each comparison explains the real differences — ingredients, feel, longevity, and who each choice fits — without exaggeration.
      </p>
      <div className="mt-6 max-w-3xl"><DisclosureNotice /></div>

      <div className="mt-10">
        <h2 className="font-display text-2xl">Quick Comparison: Lip Oil vs Lip Gloss vs Lip Balm</h2>
        <div className="mt-4">
          <ComparisonTable
            caption="Typical differences; exact formulas vary by brand."
            headers={["", "Lip Oil", "Lip Gloss", "Lip Balm"]}
            rows={[
              ["Main job", "Comfortable shine", "Maximum shine and color", "Protection and repair"],
              ["Texture", "Fluid and light", "Thicker, gel-like", "Waxy and thin"],
              ["Shine", "Soft sheen", "High and glassy", "Low to none"],
              ["Wear time", "Needs frequent reapplication", "In the middle", "Lasts longest"],
              ["Best for", "Everyday polished look", "Evening finish, over lipstick", "Dry or chapped lips"],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          Read the full comparison: <Link href="/blog/lip-oil-vs-lip-gloss-vs-lip-balm-difference" className="font-semibold underline">Lip Oil vs Lip Gloss vs Lip Balm: What&rsquo;s the Difference?</Link>
        </p>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-2xl">Quick Comparison: Eau de Parfum vs Eau de Toilette</h2>
        <div className="mt-4">
          <ComparisonTable
            caption="Typical industry ranges; exact values vary by brand."
            headers={["", "Eau de Parfum (EDP)", "Eau de Toilette (EDT)"]}
            rows={[
              ["Fragrance oil concentration", "About 15–20%", "About 5–15%"],
              ["Typical longevity", "6–8+ hours", "3–5 hours"],
              ["Strength", "Stronger, projects more", "Lighter, closer to the skin"],
              ["Best for", "Evenings, cooler weather", "Daytime, warm weather, offices"],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          Read the full comparison: <Link href="/blog/eau-de-parfum-vs-eau-de-toilette-whats-the-difference" className="font-semibold underline">Eau de Parfum vs Eau de Toilette: What&rsquo;s the Difference?</Link>
        </p>
      </div>

      <section aria-labelledby="comparisons-articles-heading" className="mt-12">
        <h2 id="comparisons-articles-heading" className="font-display text-3xl">All Comparisons</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {PRODUCT_SECTIONS.map(({ slug, label }) => {
        const products = productsByCategory(slug).slice(0, 4);
        if (products.length === 0) return null;
        return (
          <section key={slug} aria-labelledby={`comparisons-${slug}-heading`} className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 id={`comparisons-${slug}-heading`} className="font-display text-3xl">{label} Products</h2>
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

      <p className="mt-10 text-sm text-muted">
        Need help choosing within a category? See our <Link href="/buying-guides" className="font-semibold underline">Buying Guides</Link> and <Link href="/reviews" className="font-semibold underline">Product Reviews</Link>.
      </p>
    </div>
  );
}
