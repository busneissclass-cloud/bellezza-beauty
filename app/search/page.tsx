import { allArticles, searchArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Search Bellezza Beauty",
  description: "Search Bellezza Beauty guides, reviews, and comparisons — skincare, hair care, fragrance, and personal care.",
  path: "/search",
  noindex: true,
});

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = searchArticles(query);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <h1 className="mt-6 font-display text-4xl">Search Bellezza Beauty</h1>
      <form action="/search" method="get" role="search" className="mt-6 flex max-w-xl gap-2">
        <label htmlFor="search-q" className="sr-only">Search articles</label>
        <input id="search-q" name="q" type="search" defaultValue={query} placeholder="Search skincare, hair care, fragrance…"
          className="w-full border border-line bg-card px-4 py-3 text-sm focus:border-sage focus:outline-none" />
        <button type="submit" className="shrink-0 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">Search</button>
      </form>
      {query ? (
        <>
          <p className="mt-6 text-muted">
            {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;.
          </p>
          {results.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          ) : (
            <div className="mt-6 border border-line bg-card p-6">
              <p className="font-semibold">No articles matched &ldquo;{query}&rdquo;.</p>
              <p className="mt-2 text-sm text-muted">Try a broader term, such as &ldquo;skincare&rdquo;, &ldquo;hair&rdquo;, or &ldquo;perfume&rdquo; — or browse a few articles below.</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {allArticles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="mt-6 text-muted">Enter a search term above to find guides, reviews, and comparisons.</p>
      )}
    </div>
  );
}
