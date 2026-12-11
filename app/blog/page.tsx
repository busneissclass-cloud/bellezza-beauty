import { allArticles } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Beauty Blog — Guides, Explainers & Comparisons | Bellezza Beauty",
  description:
    "Browse all Bellezza Beauty articles: skincare routines, ingredient explainers, hair care guides, fragrance comparisons, and personal care routines.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">The Bellezza Beauty Blog</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every article, in one place — skincare, hair care, fragrance, and personal care guides written to answer real questions with research-backed, plain-language advice.
      </p>
      <nav aria-label="Browse by category" className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={c.href} className="border border-line bg-card px-4 py-2 text-sm font-medium hover:border-accent">{c.name}</Link>
        ))}
      </nav>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
    </div>
  );
}
