import Link from "next/link";
import { allArticles, searchArticles } from "@/lib/articles";
import { searchProducts, type Product } from "@/lib/products";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Search Bellezza Beauty",
  description:
    "Search Bellezza Beauty products and guides — skincare, hair care, body care, beauty tools, and lip care & makeup.",
  path: "/search",
  noindex: true,
});

const CATEGORY_LABELS: Record<string, string> = {
  skincare: "Skincare",
  "hair-care": "Hair Care",
  "body-care": "Body Care",
  "beauty-tools": "Beauty Tools",
  "lip-care-makeup": "Lip Care & Makeup",
};

function ProductResultCard({ product }: { product: Product }) {
  const href = `/${product.category}/${product.slug}`;
  return (
    <article className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-card">
      <Link href={href} className="block overflow-hidden" aria-label={product.name}>
        {/* Plain img: product images may be hosted by retailers, so they
            are not routed through the Next.js image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.image_alt}
          loading="lazy"
          className="card-media aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage">
          {product.brand}
          {" · "}
          <Link href={`/${product.category}`} className="hover:underline">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </Link>
        </p>
        <h3 className="mt-2 font-display text-xl leading-snug">
          <Link href={href} className="link-underline transition-colors group-hover:text-accent-dark">
            {product.name}
          </Link>
        </h3>
        {product.benefit && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.benefit}</p>
        )}
        <Link
          href={href}
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-ink transition-colors hover:text-accent-dark"
        >
          View Product <span className="card-arrow ml-1" aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const productResults = query ? searchProducts(query) : [];
  const articleResults = query ? searchArticles(query) : [];
  const total = productResults.length + articleResults.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <h1 className="mt-6 font-display text-4xl">Search Bellezza Beauty</h1>
      <form action="/search" method="get" role="search" className="mt-6 flex max-w-xl gap-2">
        <label htmlFor="search-q" className="sr-only">
          Search products and guides
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Search products and guides…"
          className="min-h-11 w-full rounded-full border border-line bg-card px-5 py-3 text-sm placeholder:text-muted focus:border-sage focus:outline-none"
        />
        <button
          type="submit"
          className="btn-shine min-h-11 shrink-0 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-sage"
        >
          Search
        </button>
      </form>

      {query ? (
        <>
          <p aria-live="polite" className="mt-6 text-muted">
            {total} result{total === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
            {total > 0 &&
              ` — ${productResults.length} product${productResults.length === 1 ? "" : "s"} and ${articleResults.length} guide${articleResults.length === 1 ? "" : "s"}`}
            .
          </p>

          {productResults.length > 0 && (
            <section aria-labelledby="search-products-heading" className="mt-8">
              <h2 id="search-products-heading" className="font-display text-2xl">
                Products
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {productResults.map((p) => (
                  <ProductResultCard key={`${p.category}-${p.slug}`} product={p} />
                ))}
              </div>
            </section>
          )}

          {articleResults.length > 0 && (
            <section aria-labelledby="search-guides-heading" className="mt-10">
              <h2 id="search-guides-heading" className="font-display text-2xl">
                Guides
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articleResults.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          )}

          {total === 0 && (
            <div className="mt-6 border border-line bg-card p-6">
              <p className="font-semibold">Nothing matched &ldquo;{query}&rdquo;.</p>
              <p className="mt-2 text-sm text-muted">
                Try a broader term, such as &ldquo;skincare&rdquo;, &ldquo;hair&rdquo;, or
                &ldquo;lip&rdquo; — or start with a few guides below.
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {allArticles.slice(0, 3).map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="mt-6 text-muted">
          Enter a search term above to find products, guides, reviews, and comparisons.
        </p>
      )}
    </div>
  );
}
