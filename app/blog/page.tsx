import Link from "next/link";
import { allArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Beauty Blog — Guides, Explainers & Comparisons | Bellezza Beauty",
  description:
    "Browse all Bellezza Beauty articles: skincare routines, hair care guides, body care, beauty tools, and lip care & makeup — research-backed, plain-language advice.",
  path: "/blog",
});

// The five editorial categories, in display order. Labels come from the
// articles themselves so the chips always match the published content.
const CATEGORY_ORDER = ["skincare", "hair-care", "body-care", "beauty-tools", "lip-care-makeup"];

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const filters = CATEGORY_ORDER.flatMap((slug) => {
    const match = allArticles.find((a) => a.categorySlug === slug);
    return match ? [{ slug, label: match.category }] : [];
  });
  const active = filters.some((f) => f.slug === category) ? category : undefined;
  const articles = [...allArticles]
    .filter((a) => !active || a.categorySlug === active)
    .sort((a, b) => b.published.localeCompare(a.published));
  const activeLabel = filters.find((f) => f.slug === active)?.label;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">The Bellezza Beauty Blog</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every article, in one place — skincare, hair care, body care, beauty tools, and lip care &amp; makeup guides written to answer real questions with research-backed, plain-language advice.
      </p>
      <nav aria-label="Filter articles by category" className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/blog"
          aria-current={!active ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            !active ? "border-ink bg-ink text-white" : "border-line bg-card hover:border-accent"
          }`}
        >
          All articles
        </Link>
        {filters.map((f) => (
          <Link
            key={f.slug}
            href={`/blog?category=${f.slug}`}
            aria-current={active === f.slug ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === f.slug ? "border-ink bg-ink text-white" : "border-line bg-card hover:border-accent"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </nav>
      <p className="mt-6 text-sm text-muted" role="status">
        {activeLabel
          ? `${articles.length} ${activeLabel} ${articles.length === 1 ? "article" : "articles"}`
          : `${articles.length} articles`}
      </p>
      {articles.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      ) : (
        <p className="mt-4 leading-relaxed text-muted">
          No articles in this category yet. <Link href="/blog" className="font-semibold underline">Browse all articles</Link>.
        </p>
      )}
    </div>
  );
}
