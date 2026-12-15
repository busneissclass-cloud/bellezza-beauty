import Link from "next/link";
import { allArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import AffiliateProductSection from "@/components/affiliate/AffiliateProductSection";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Product Reviews | Bellezza Beauty",
  description:
    "Honest Bellezza Beauty product reviews and buying guidance — what to look for, what matters, and what to skip. We never publish fake reviews or invented ratings.",
  path: "/reviews",
});

const reviewSlugs = [
  "best-skincare-products-for-a-simple-morning-routine",
  "how-to-choose-a-moisturizer-for-your-skin-type",
  "how-to-choose-shampoo-and-conditioner-for-your-hair-type",
  "skincare-ingredients-explained-retinol-niacinamide-hyaluronic-acid",
];

export default function Reviews() {
  const articles = reviewSlugs.map((s) => allArticles.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Product Reviews" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">Product Reviews</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">
        Honest editorial guidance on choosing beauty products. We explain what to look for, which ingredients matter, and how to judge a product for your skin or hair — and we are explicit about what we have and have not tested. We never publish fake reviews, fabricated ratings, or invented test results.
      </p>
      <div className="mt-6 max-w-3xl"><DisclosureNotice /></div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      <AffiliateProductSection categories={["skincare", "hair-care"]} perCategory={2} title="Recommended Picks" />
      <p className="mt-8 text-sm text-muted">
        Looking for step-by-step choosing help? See our <Link href="/buying-guides" className="font-semibold underline">Buying Guides</Link> and <Link href="/comparisons" className="font-semibold underline">Product Comparisons</Link>.
      </p>
    </div>
  );
}
