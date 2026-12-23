import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, HeartHandshake, Instagram, Search, Sparkles } from "lucide-react";
import { allArticles, type Article } from "@/lib/articles";
import { CATEGORIES, SOCIAL } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import { CountUp, HeroParallax } from "@/components/MotionExtras";
import { PRODUCTS } from "@/lib/products";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Nolysora — Discover Your Beauty. Make Every Choice Count.",
  description:
    "Thoughtful beauty guides for readers in the United States: skincare, hair care, body care, beauty tools, and lip care & makeup — with honest product guidance.",
  path: "/",
  image: "/images/hero.svg",
});

// Homepage sections draw from one shared pool so no article repeats across
// sections: featured first, then category picks, then the latest remaining.
const usedSlugs = new Set<string>();
function take(articles: Article[], count: number): Article[] {
  const picked = articles.filter((a) => !usedSlugs.has(a.slug)).slice(0, count);
  picked.forEach((a) => usedSlugs.add(a.slug));
  return picked;
}
function bySlug(slugs: string[]): Article[] {
  return slugs
    .map((slug) => allArticles.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));
}
const newestFirst = [...allArticles].sort((a, b) => b.published.localeCompare(a.published));

const featured = take(
  bySlug([
    "best-korean-skincare-routine-for-beginners",
    "glass-skin-routine-step-by-step",
    "how-to-use-a-gua-sha-tool-beginners-guide",
  ]),
  3,
);
const skincarePicks = take(newestFirst.filter((a) => a.categorySlug === "skincare"), 3);
const hairPicks = take(newestFirst.filter((a) => a.categorySlug === "hair-care"), 3);
const latestGuides = take(newestFirst, 6);

const instagramTiles = [
  { src: "/images/hero.svg", alt: "Elegant editorial artwork in warm beige and sage tones for Nolysora on Instagram" },
  { src: "/images/category-skincare.svg", alt: "Abstract editorial artwork in warm beige and sage tones representing skincare" },
  { src: "/images/article-moisturizer.svg", alt: "Abstract editorial artwork in soft beige and sage tones representing moisturizer" },
  { src: "/images/category-hair-care.svg", alt: "Abstract editorial artwork in warm beige and sage tones representing hair care" },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <HeroParallax className="relative">
        <div aria-hidden className="gradient-pan absolute inset-0 bg-gradient-to-br from-cream via-sand/60 to-cream" />
        <div aria-hidden className="hero-aurora" />
        <Sparkles aria-hidden className="sparkle absolute left-[8%] top-16 h-5 w-5 text-accent" />
        <Sparkles aria-hidden className="sparkle absolute right-[12%] top-10 h-4 w-4 text-sage" style={{ animationDelay: "-1.4s" }} />
        <Sparkles aria-hidden className="sparkle absolute bottom-24 left-[42%] hidden h-4 w-4 text-accent-dark md:block" style={{ animationDelay: "-2.6s" }} />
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
              Beauty Begins With <span className="text-shimmer-ink accent-underline">Better Choices.</span>
            </h1>
            <p className="animate-fade-up mt-5 max-w-lg leading-relaxed text-muted" style={{ animationDelay: "240ms" }}>
              Explore thoughtful beauty guides, skincare insights, haircare advice, and product recommendations to make your everyday routine simpler.
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
              <Link href="/blog" className="btn-shine group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage">
                Explore Beauty Guides
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link href="/skincare" className="btn-press inline-flex items-center gap-2 rounded-full border border-ink bg-card/60 px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-sand">
                Start With Skincare
              </Link>
            </div>
            <dl className="animate-fade-up mt-9 flex gap-8" style={{ animationDelay: "480ms" }}>
              {[
                { value: allArticles.length, label: "Beauty guides" },
                { value: PRODUCTS.length, label: "Product picks" },
                { value: CATEGORIES.length, label: "Categories" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl font-semibold text-ink">
                    <CountUp value={stat.value} />
                  </dd>
                  <dt className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sage">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="animate-fade-up parallax-layer relative" style={{ animationDelay: "220ms", "--depth": "-9px" } as React.CSSProperties}>
            <span aria-hidden className="animate-spin-slow absolute -right-6 -top-6 h-28 w-28 rounded-full border border-dashed border-accent/60" />
            <span aria-hidden className="orb animate-float -bottom-8 -left-8 h-32 w-32 bg-accent/35 blur-2xl" />
            <div className="animate-float relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20 ring-1 ring-line">
              <Image src="/images/hero.svg" alt="Elegant editorial artwork in warm beige and sage tones for Nolysora" width={1000} height={700} priority className="aspect-[10/7] w-full object-cover" />
            </div>
            <Link href="/skincare" className="chip-float absolute -left-3 top-8 hidden min-h-11 items-center rounded-full border border-line bg-card/85 px-4 py-2 text-xs font-semibold shadow-lg shadow-ink/10 backdrop-blur transition-colors hover:bg-sand sm:inline-flex">
              Skincare routines
            </Link>
            <Link href="/hair-care" className="chip-float absolute -right-2 bottom-14 hidden min-h-11 items-center rounded-full border border-line bg-card/85 px-4 py-2 text-xs font-semibold shadow-lg shadow-ink/10 backdrop-blur transition-colors hover:bg-sand sm:inline-flex" style={{ animationDelay: "-2.2s" }}>
              Hair care guides
            </Link>
            <Link href="/lip-care-makeup" className="chip-float absolute bottom-4 left-6 hidden min-h-11 items-center rounded-full border border-line bg-card/85 px-4 py-2 text-xs font-semibold shadow-lg shadow-ink/10 backdrop-blur transition-colors hover:bg-sand lg:inline-flex" style={{ animationDelay: "-3.8s" }}>
              Lip care &amp; makeup
            </Link>
          </div>
        </div>

        </HeroParallax>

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
        <p className="mt-2 max-w-2xl text-muted">Five places to start — skincare, hair care, body care, beauty tools, and lip care &amp; makeup, each a complete, connected guide to part of your routine.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 110} variant={i % 2 ? "fade-right" : "fade-left"} className="flex">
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
          <p className="mt-2 text-muted">Our newest featured guides — the Korean skincare routine, glass skin, and gua sha basics readers are asking about now.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featured.map((a, i) => (
              <Reveal key={a.slug} delay={i * 110} variant={i === 1 ? "scale-in" : i === 0 ? "fade-left" : "fade-right"} className="flex"><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKINCARE PICKS */}
      <section aria-labelledby="skincare-picks-heading" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Reveal><h2 id="skincare-picks-heading" className="font-display text-3xl">Skincare Picks</h2></Reveal>
            <p className="mt-2 text-muted">Routines, ingredients, and moisturizer guidance — the skincare essentials in one place.</p>
          </div>
          <Link href="/skincare" className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">All skincare guides →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {skincarePicks.map((a, i) => (
            <Reveal key={a.slug} delay={i * 110} variant={i === 1 ? "scale-in" : i === 0 ? "fade-left" : "fade-right"} className="flex"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
      </section>

      {/* HAIR CARE PICKS */}
      <section aria-labelledby="hair-picks-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Reveal><h2 id="hair-picks-heading" className="font-display text-3xl">Hair Care Picks</h2></Reveal>
              <p className="mt-2 max-w-2xl text-muted">Hair routines, shampoo and conditioner guidance, and clear comparisons of oils and serums.</p>
            </div>
            <Link href="/hair-care" className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">All hair care guides →</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {hairPicks.map((a, i) => (
              <Reveal key={a.slug} delay={i * 110} variant={i === 1 ? "scale-in" : i === 0 ? "fade-left" : "fade-right"} className="flex"><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section aria-labelledby="latest-heading" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Reveal><h2 id="latest-heading" className="font-display text-3xl">Latest Beauty Guides</h2></Reveal>
            <p className="mt-2 text-muted">More new guides from the Nolysora editorial team — beauty tools, lip care &amp; makeup, and body care.</p>
          </div>
          <Link href="/blog" className="hidden shrink-0 text-sm font-semibold hover:text-accent-dark sm:block">View all articles →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestGuides.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 110} variant={i % 3 === 1 ? "blur-in" : "fade-up"} className="flex"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/reviews" className="text-sm font-semibold hover:text-accent-dark">Product reviews →</Link>
          <Link href="/buying-guides" className="text-sm font-semibold hover:text-accent-dark">Buying guides →</Link>
          <Link href="/comparisons" className="text-sm font-semibold hover:text-accent-dark">Product comparisons →</Link>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section aria-labelledby="instagram-heading" className="border-y border-line bg-sand/50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              <Instagram className="h-4 w-4 text-accent-dark" aria-hidden /> Follow along
            </p>
            <h2 id="instagram-heading" className="mt-3 font-display text-3xl">Nolysora on Instagram</h2>
          </Reveal>
          <p className="mt-2 max-w-2xl text-muted">
            Daily beauty tips, routine ideas, and new guide announcements at{" "}
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline hover:text-accent-dark">@bellezzabeauty_skincare</a>.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {instagramTiles.map((tile, i) => (
              <Reveal key={tile.src} delay={i * 110} variant="scale-in" className="flex">
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nolysora on Instagram (@bellezzabeauty_skincare)"
                  className="card-lift group block w-full overflow-hidden rounded-xl border border-line bg-card"
                >
                  <Image src={tile.src} alt={tile.alt} width={600} height={600} className="card-media aspect-square w-full object-cover" />
                  <span className="flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-colors group-hover:text-accent-dark">
                    <Instagram className="h-4 w-4" aria-hidden /> @bellezzabeauty_skincare
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section aria-label="Follow Nolysora" className="mx-auto max-w-6xl px-4 py-14">
        <Reveal><NewsletterForm /></Reveal>
      </section>

      {/* TRUST */}
      <section aria-labelledby="trust-heading" className="relative border-t border-line bg-sand/50">
        <hr aria-hidden className="divider-glow absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Reveal><h2 id="trust-heading" className="font-display text-3xl">Why Readers Trust Nolysora</h2></Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Reveal variant="fade-left" className="flex"><div className="card-lift w-full rounded-xl border border-line bg-card p-6">
              <BookOpen className="animate-float h-6 w-6 text-sage" aria-hidden />
              <h3 className="mt-3 font-display text-xl">Research first</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Every guide starts with widely accepted dermatology and beauty-care sources. We link to them so you can check our work.</p>
            </div></Reveal>
            <Reveal variant="scale-in" delay={110} className="flex"><div className="card-lift w-full rounded-xl border border-line bg-card p-6">
              <FlaskConical className="animate-float h-6 w-6 text-sage" style={{ animationDelay: "-2s" }} aria-hidden />
              <h3 className="mt-3 font-display text-xl">Honest about testing</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">We clearly distinguish researched recommendations from hands-on testing — and we never invent reviews, ratings, or test results.</p>
            </div></Reveal>
            <Reveal variant="fade-right" delay={220} className="flex"><div className="card-lift w-full rounded-xl border border-line bg-card p-6">
              <HeartHandshake className="animate-float h-6 w-6 text-sage" style={{ animationDelay: "-4s" }} aria-hidden />
              <h3 className="mt-3 font-display text-xl">Your interests first</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Affiliate commissions never influence our editorial choices. Any affiliate relationship is disclosed clearly, every time.</p>
            </div></Reveal>
          </div>
          <p className="mt-6 text-sm">
            Read our <Link href="/editorial-policy" className="font-semibold underline">Editorial Policy</Link> and{" "}
            <Link href="/affiliate-disclosure" className="font-semibold underline">Affiliate Disclosure</Link> to see exactly how we work.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <Search className="h-4 w-4" aria-hidden /> Looking for something specific? Try the{" "}
            <Link href="/search" className="font-semibold text-ink underline">search page</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
