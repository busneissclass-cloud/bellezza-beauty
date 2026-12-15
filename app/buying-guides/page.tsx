import Link from "next/link";
import { allArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import AffiliateProductSection from "@/components/affiliate/AffiliateProductSection";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Beauty Buying Guides | Bellezza Beauty",
  description:
    "Step-by-step beauty buying guides: how to choose a moisturizer, shampoo and conditioner, perfume, and a simple morning skincare routine.",
  path: "/buying-guides",
});

const guideSlugs = [
  "how-to-choose-a-moisturizer-for-your-skin-type",
  "how-to-choose-shampoo-and-conditioner-for-your-hair-type",
  "how-to-choose-a-perfume-that-matches-your-preferences",
  "best-skincare-products-for-a-simple-morning-routine",
  "how-to-build-a-simple-skincare-routine-for-beginners",
  "how-to-build-a-simple-personal-care-routine",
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
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      <AffiliateProductSection categories={["skincare", "hair-care", "fragrance", "personal-care"]} perCategory={2} title="Recommended Picks" />
      <p className="mt-8 text-sm text-muted">
        Compare two options side by side in our <Link href="/comparisons" className="font-semibold underline">Product Comparisons</Link>, or read individual guidance in <Link href="/reviews" className="font-semibold underline">Product Reviews</Link>.
      </p>
    </div>
  );
}
