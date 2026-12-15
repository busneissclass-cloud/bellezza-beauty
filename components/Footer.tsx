import Link from "next/link";
import { ArrowRight, Facebook, Instagram, Sparkles } from "lucide-react";
import { CATEGORIES, SITE_NAME, SITE_TAGLINE, SOCIAL } from "@/lib/site";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";

const linkCls =
  "link-underline text-cream/70 transition-colors hover:text-cream";
const headingCls =
  "text-sm font-semibold uppercase tracking-[0.18em] text-accent";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      {/* Animated gradient glow + floating orbs */}
      <div
        aria-hidden
        className="gradient-pan absolute inset-0 bg-gradient-to-br from-ink via-[#3a332c] to-[#46503f] opacity-90"
      />
      <span aria-hidden className="orb animate-float-slow -left-24 -top-24 h-72 w-72 bg-accent/25 blur-3xl" />
      <span aria-hidden className="orb animate-float-slow -bottom-32 right-0 h-80 w-80 bg-sage/30 blur-3xl" style={{ animationDelay: "-6s" }} />
      <span aria-hidden className="orb animate-pulse-soft left-1/2 top-10 h-40 w-40 bg-sand/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-16">
        {/* Big shimmer wordmark */}
        <Reveal className="text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            <Sparkles className="animate-pulse-soft h-3.5 w-3.5" aria-hidden />
            {SITE_TAGLINE}
            <Sparkles className="animate-pulse-soft h-3.5 w-3.5" aria-hidden />
          </p>
          <p className="text-shimmer font-display mt-4 text-5xl font-bold tracking-wide md:text-6xl">
            {SITE_NAME}
          </p>
        </Reveal>

        {/* CTA row — honest links, no fake form */}
        <Reveal delay={120} className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 rounded-2xl border border-cream/15 bg-cream/5 px-6 py-7 text-center backdrop-blur-sm">
          <p className="font-display text-2xl">Start with one better choice today.</p>
          <p className="max-w-lg text-sm leading-relaxed text-cream/70">
            Read the latest skincare, hair care, and fragrance guides from the Bellezza Beauty editorial team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/blog"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand"
            >
              Explore Beauty Guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
            >
              Search the Guides
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-cream/70">{SITE_TAGLINE}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              A premium beauty publication sharing thoughtful guides, skincare insights, hair care advice, and product recommendations for readers in the United States.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SOCIAL.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bellezza Beauty on Pinterest"
                className="icon-lift grid h-10 w-10 place-items-center rounded-full border border-cream/25 bg-cream/5 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <span className="font-display text-sm font-bold" aria-hidden>P</span>
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bellezza Beauty on Instagram"
                className="icon-lift grid h-10 w-10 place-items-center rounded-full border border-cream/25 bg-cream/5 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bellezza Beauty on Facebook"
                className="icon-lift grid h-10 w-10 place-items-center rounded-full border border-cream/25 bg-cream/5 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Categories">
            <h2 className={headingCls}>Categories</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={c.href} className={linkCls}>{c.name}</Link>
                </li>
              ))}
              <li><Link href="/reviews" className={linkCls}>Product Reviews</Link></li>
              <li><Link href="/buying-guides" className={linkCls}>Beauty Buying Guides</Link></li>
            </ul>
          </nav>

          <nav aria-label="Important pages">
            <h2 className={headingCls}>About</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className={linkCls}>About Us</Link></li>
              <li><Link href="/editorial-policy" className={linkCls}>Editorial Policy</Link></li>
              <li><Link href="/blog" className={linkCls}>Blog</Link></li>
              <li><Link href="/contact" className={linkCls}>Contact Us</Link></li>
              <li><Link href="/sitemap" className={linkCls}>Sitemap</Link></li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className={headingCls}>Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/affiliate-disclosure" className={linkCls}>Affiliate Disclosure</Link></li>
              <li><Link href="/privacy-policy" className={linkCls}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={linkCls}>Terms and Conditions</Link></li>
              <li><Link href="/cookie-policy" className={linkCls}>Cookie Policy</Link></li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-cream/60">
              Some links on this site may be affiliate links. See our{" "}
              <Link href="/affiliate-disclosure" className="underline transition-colors hover:text-cream">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-center text-xs text-cream/60 sm:flex-row sm:text-left">
          <p>© {year} {SITE_NAME}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Sparkles className="animate-pulse-soft h-3 w-3 text-accent" aria-hidden />
            {SITE_TAGLINE}
          </p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
