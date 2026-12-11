import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, HeartHandshake, Search } from "lucide-react";
import { allArticles, getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import NewsletterForm from "@/components/NewsletterForm";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Bellezza Beauty — Discover Your Beauty. Make Every Choice Count.",
  description:
    "Thoughtful beauty guides, skincare insights, hair care advice, fragrance explainers, and honest product recommendations for readers in the United States.",
  path: "/",
  image: "/images/hero.svg",
});

const editorsPicks = [
  "skincare-ingredients-explained-retinol-niacinamide-hyaluronic-acid",
  "eau-de-parfum-vs-eau-de-toilette-whats-the-difference",
  "how-to-build-a-simple-skincare-routine-for-beginners",
];
const reviewArticles = [
  "best-skincare-products-for-a-simple-morning-routine",
  "how-to-choose-a-moisturizer-for-your-skin-type",
  "how-to-choose-shampoo-and-conditioner-for-your-hair-type",
];
const guideArticles = [
  "how-to-build-a-hair-care-routine-for-healthy-looking-hair",
  "how-to-choose-a-perfume-that-matches-your-preferences",
  "how-to-build-a-simple-personal-care-routine",
];

function pick(slugs: string[]) {
  return slugs.map((s) => allArticles.find((a) => a.slug === s)!).filter(Boolean);
}

export default function Home() {
  const latest = [...allArticles].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 6);
  return (
    <div>
      {/* HERO */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">A premium beauty publication</p>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Beauty Begins With Better Choices.</h1>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">
              Explore thoughtful beauty guides, skincare insights, haircare advice, and product recommendations to make your everyday routine simpler.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/blog" className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">
                Explore Beauty Guides <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/skincare" className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-semibold hover:bg-sand">
                Start With Skincare
              </Link>
            </div>
          </div>
          <div>
            <Image src="/images/hero.svg" alt="Elegant editorial artwork in warm beige and sage tones for Bellezza Beauty" width={1000} height={700} priority className="aspect-[10/7] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="categories-heading" className="font-display text-3xl">Featured Categories</h2>
        <p className="mt-2 max-w-2xl text-muted">Four places to start — each one a complete, connected guide to a part of your routine.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <article key={c.slug} className="group border border-line bg-card transition-shadow hover:shadow-md">
              <Link href={c.href} aria-label={c.name}>
                <Image src={c.image} alt={c.imageAlt} width={600} height={400} className="aspect-[3/2] w-full object-cover" />
              </Link>
              <div className="p-5">
                <h3 className="font-display text-xl"><Link href={c.href} className="group-hover:underline">{c.name}</Link></h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                <Link href={c.href} className="mt-3 inline-block text-sm font-semibold hover:text-accent-dark">Explore {c.name} →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDITOR'S PICKS */}
      <section aria-labelledby="picks-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="picks-heading" className="font-display text-3xl">Editor&rsquo;s Picks</h2>
          <p className="mt-2 text-muted">The guides our editors recommend first — the ones that answer the questions readers ask most.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pick(editorsPicks).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section aria-labelledby="latest-heading" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="latest-heading" className="font-display text-3xl">Latest Beauty Articles</h2>
            <p className="mt-2 text-muted">New guides, explainers, and comparisons from the Bellezza Beauty editorial team.</p>
          </div>
          <Link href="/blog" className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">View all articles →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {/* PRODUCT REVIEWS */}
      <section aria-labelledby="reviews-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="reviews-heading" className="font-display text-3xl">Product Reviews</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Honest editorial guidance on choosing products — what to look for, what matters, and what to skip. We clearly label researched guidance and never claim testing we have not done.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pick(reviewArticles).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-6"><Link href="/reviews" className="text-sm font-semibold hover:text-accent-dark">All product reviews →</Link></p>
        </div>
      </section>

      {/* BUYING GUIDES */}
      <section aria-labelledby="guides-heading" className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="guides-heading" className="font-display text-3xl">Buying Guides</h2>
        <p className="mt-2 max-w-2xl text-muted">Step-by-step guides that help you choose the right product for your skin, hair, and preferences — before you spend anything.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pick(guideArticles).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/buying-guides" className="text-sm font-semibold hover:text-accent-dark">All buying guides →</Link>
          <Link href="/comparisons" className="text-sm font-semibold hover:text-accent-dark">Product comparisons →</Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section aria-labelledby="newsletter-heading" className="mx-auto max-w-6xl px-4 pb-14">
        <NewsletterForm />
      </section>

      {/* TRUST */}
      <section aria-labelledby="trust-heading" className="border-t border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="trust-heading" className="font-display text-3xl">Why Readers Trust Bellezza Beauty</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border border-line bg-card p-6">
              <BookOpen className="h-6 w-6 text-sage" aria-hidden />
              <h3 className="mt-3 font-display text-xl">Research first</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Every guide starts with widely accepted dermatology and beauty-care sources. We link to them so you can check our work.</p>
            </div>
            <div className="border border-line bg-card p-6">
              <FlaskConical className="h-6 w-6 text-sage" aria-hidden />
              <h3 className="mt-3 font-display text-xl">Honest about testing</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">We clearly distinguish researched recommendations from hands-on testing — and we never invent reviews, ratings, or test results.</p>
            </div>
            <div className="border border-line bg-card p-6">
              <HeartHandshake className="h-6 w-6 text-sage" aria-hidden />
              <h3 className="mt-3 font-display text-xl">Your interests first</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Affiliate commissions never influence our editorial choices. Any affiliate relationship is disclosed clearly, every time.</p>
            </div>
          </div>
          <p className="mt-6 text-sm">
            Read our <Link href="/editorial-policy" className="font-semibold underline">Editorial Policy</Link> and{" "}
            <Link href="/affiliate-disclosure" className="font-semibold underline">Affiliate Disclosure</Link> to see exactly how we work.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <Search className="h-4 w-4" aria-hidden /> Looking for something specific? Try the{" "}
            <Link href="/search" className="font-semibold text-ink underline">search page</Link>.
          </p>
          <p className="sr-only">{getArticlesByCategory("skincare").length} skincare articles published.</p>
        </div>
      </section>
    </div>
  );
}
