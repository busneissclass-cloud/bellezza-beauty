import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, HeartHandshake, Search, Sparkles } from "lucide-react";
import { allArticles, getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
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
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="gradient-pan absolute inset-0 bg-gradient-to-br from-cream via-sand/60 to-cream" />
        <span aria-hidden className="orb animate-float-slow -left-28 top-6 h-80 w-80 bg-accent/30 blur-3xl" />
        <span aria-hidden className="orb animate-float-slow right-0 top-24 h-72 w-72 bg-sage/25 blur-3xl" style={{ animationDelay: "-5s" }} />
        <span aria-hidden className="orb animate-pulse-soft bottom-4 left-1/3 h-44 w-44 bg-sand blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-accent/50 bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sage backdrop-blur">
              <Sparkles className="animate-pulse-soft h-3.5 w-3.5 text-accent-dark" aria-hidden />
              A premium beauty publication
            </p>
            <h1 className="animate-fade-up mt-5 font-display text-4xl leading-tight md:text-6xl" style={{ animationDelay: "120ms" }}>
              Beauty Begins With <span className="text-shimmer-ink">Better Choices.</span>
            </h1>
            <p className="animate-fade-up mt-5 max-w-lg leading-relaxed text-muted" style={{ animationDelay: "240ms" }}>
              Explore thoughtful beauty guides, skincare insights, haircare advice, and product recommendations to make your everyday routine simpler.
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
              <Link href="/blog" className="btn-shine group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage">
                Explore Beauty Guides
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link href="/skincare" className="inline-flex items-center gap-2 rounded-full border border-ink bg-card/60 px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-sand">
                Start With Skincare
              </Link>
            </div>
          </div>
          <div className="animate-fade-up relative" style={{ animationDelay: "220ms" }}>
            <span aria-hidden className="animate-spin-slow absolute -right-6 -top-6 h-28 w-28 rounded-full border border-dashed border-accent/60" />
            <span aria-hidden className="orb animate-float -bottom-8 -left-8 h-32 w-32 bg-accent/35 blur-2xl" />
            <div className="animate-float relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20 ring-1 ring-line">
              <Image src="/images/hero.svg" alt="Elegant editorial artwork in warm beige and sage tones for Bellezza Beauty" width={1000} height={700} priority className="aspect-[10/7] w-full object-cover" />
            </div>
          </div>
        </div>

        {/* Categories marquee strip */}
        <div className="relative border-t border-line/70 bg-card/50 backdrop-blur">
          <div className="marquee py-3.5" aria-label="Beauty categories">
            <div className="marquee-track" style={{ "--marquee-duration": "30s" } as React.CSSProperties}>
              {[0, 1].map((half) => (
                <span key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
                  {[...CATEGORIES.map((c) => ({ label: c.name, href: c.href })),
                    { label: "Product Reviews", href: "/reviews" },
                    { label: "Beauty Buying Guides", href: "/buying-guides" },
                    { label: "Product Comparisons", href: "/comparisons" }].map((item) => (
                    <span key={`${half}-${item.href}`} className="flex items-center gap-8 pr-8">
                      <Link
                        href={item.href}
                        tabIndex={half === 1 ? -1 : undefined}
                        className="font-display whitespace-nowrap text-lg italic text-ink/80 transition-colors hover:text-accent-dark"
                      >
                        {item.label}
                      </Link>
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 py-14">
        <Reveal><h2 id="categories-heading" className="font-display text-3xl">Featured Categories</h2></Reveal>
        <p className="mt-2 max-w-2xl text-muted">Four places to start — each one a complete, connected guide to a part of your routine.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 110} className="flex">
              <article className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-card">
                <Link href={c.href} aria-label={c.name} className="block overflow-hidden">
                  <Image src={c.image} alt={c.imageAlt} width={600} height={400} className="card-media aspect-[3/2] w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl">
                    <Link href={c.href} className="link-underline transition-colors group-hover:text-accent-dark">{c.name}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.description}</p>
                  <Link href={c.href} className="mt-3 inline-block text-sm font-semibold transition-colors hover:text-accent-dark">
                    Explore {c.name} <span className="card-arrow" aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDITOR'S PICKS */}
      <section aria-labelledby="picks-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Reveal><h2 id="picks-heading" className="font-display text-3xl">Editor&rsquo;s Picks</h2></Reveal>
          <p className="mt-2 text-muted">The guides our editors recommend first — the ones that answer the questions readers ask most.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pick(editorsPicks).map((a, i) => (
              <Reveal key={a.slug} delay={i * 110} className="flex"><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section aria-labelledby="latest-heading" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Reveal><h2 id="latest-heading" className="font-display text-3xl">Latest Beauty Articles</h2></Reveal>
            <p className="mt-2 text-muted">New guides, explainers, and comparisons from the Bellezza Beauty editorial team.</p>
          </div>
          <Link href="/blog" className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">View all articles →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 110} className="flex"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
      </section>

      {/* PRODUCT REVIEWS */}
      <section aria-labelledby="reviews-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Reveal><h2 id="reviews-heading" className="font-display text-3xl">Product Reviews</h2></Reveal>
          <p className="mt-2 max-w-2xl text-muted">
            Honest editorial guidance on choosing products — what to look for, what matters, and what to skip. We clearly label researched guidance and never claim testing we have not done.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pick(reviewArticles).map((a, i) => (
              <Reveal key={a.slug} delay={i * 110} className="flex"><ArticleCard article={a} /></Reveal>
            ))}
          </div>
          <p className="mt-6"><Link href="/reviews" className="text-sm font-semibold hover:text-accent-dark">All product reviews →</Link></p>
        </div>
      </section>

      {/* BUYING GUIDES */}
      <section aria-labelledby="guides-heading" className="mx-auto max-w-6xl px-4 py-14">
        <Reveal><h2 id="guides-heading" className="font-display text-3xl">Buying Guides</h2></Reveal>
        <p className="mt-2 max-w-2xl text-muted">Step-by-step guides that help you choose the right product for your skin, hair, and preferences — before you spend anything.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pick(guideArticles).map((a, i) => (
            <Reveal key={a.slug} delay={i * 110} className="flex"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/buying-guides" className="text-sm font-semibold hover:text-accent-dark">All buying guides →</Link>
          <Link href="/comparisons" className="text-sm font-semibold hover:text-accent-dark">Product comparisons →</Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section aria-labelledby="newsletter-heading" className="mx-auto max-w-6xl px-4 pb-14">
        <Reveal><NewsletterForm /></Reveal>
      </section>

      {/* TRUST */}
      <section aria-labelledby="trust-heading" className="border-t border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Reveal><h2 id="trust-heading" className="font-display text-3xl">Why Readers Trust Bellezza Beauty</h2></Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="card-lift rounded-xl border border-line bg-card p-6">
              <BookOpen className="animate-float h-6 w-6 text-sage" aria-hidden />
              <h3 className="mt-3 font-display text-xl">Research first</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Every guide starts with widely accepted dermatology and beauty-care sources. We link to them so you can check our work.</p>
            </div>
            <div className="card-lift rounded-xl border border-line bg-card p-6">
              <FlaskConical className="animate-float h-6 w-6 text-sage" style={{ animationDelay: "-2s" }} aria-hidden />
              <h3 className="mt-3 font-display text-xl">Honest about testing</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">We clearly distinguish researched recommendations from hands-on testing — and we never invent reviews, ratings, or test results.</p>
            </div>
            <div className="card-lift rounded-xl border border-line bg-card p-6">
              <HeartHandshake className="animate-float h-6 w-6 text-sage" style={{ animationDelay: "-4s" }} aria-hidden />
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
