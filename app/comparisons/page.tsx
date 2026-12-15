import Link from "next/link";
import { allArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import ComparisonTable from "@/components/affiliate/ComparisonTable";
import AffiliateProductSection from "@/components/affiliate/AffiliateProductSection";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Product Comparisons | Bellezza Beauty",
  description:
    "Clear beauty product comparisons: hair oil vs hair serum, eau de parfum vs eau de toilette, and more — so you can choose with confidence.",
  path: "/comparisons",
});

const comparisonSlugs = [
  "hair-oil-vs-hair-serum-whats-the-difference",
  "eau-de-parfum-vs-eau-de-toilette-whats-the-difference",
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
      <div className="mt-8">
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
              ["Price", "Usually higher", "Usually lower"],
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          Read the full comparison: <Link href="/blog/eau-de-parfum-vs-eau-de-toilette-whats-the-difference" className="font-semibold underline">Eau de Parfum vs Eau de Toilette: What&rsquo;s the Difference?</Link>
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      <AffiliateProductSection categories={["fragrance", "hair-care"]} perCategory={2} title="Recommended Picks" />
      <p className="mt-8 text-sm text-muted">
        More comparisons are planned as new guides are published. See also our <Link href="/buying-guides" className="font-semibold underline">Buying Guides</Link>.
      </p>
    </div>
  );
}
