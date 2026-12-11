import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { CATEGORIES, SITE_NAME, SITE_TAGLINE, SOCIAL } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-sand/60">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-muted">{SITE_TAGLINE}</p>
            <p className="mt-3 text-sm text-muted">
              A premium beauty publication sharing thoughtful guides, skincare insights, hair care advice, and product recommendations for readers in the United States.
            </p>
            <div className="mt-4 flex gap-3">
              <a href={SOCIAL.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Bellezza Beauty on Pinterest"
                className="rounded-full border border-line bg-card p-2 hover:border-accent">
                <span className="font-display text-sm font-bold" aria-hidden>P</span>
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Bellezza Beauty on Instagram"
                className="rounded-full border border-line bg-card p-2 hover:border-accent"><Instagram className="h-4 w-4" aria-hidden /></a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Bellezza Beauty on Facebook"
                className="rounded-full border border-line bg-card p-2 hover:border-accent"><Facebook className="h-4 w-4" aria-hidden /></a>
            </div>
          </div>
          <nav aria-label="Categories">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Categories</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link href={c.href} className="text-muted hover:text-ink hover:underline">{c.name}</Link></li>
              ))}
              <li><Link href="/reviews" className="text-muted hover:text-ink hover:underline">Product Reviews</Link></li>
              <li><Link href="/buying-guides" className="text-muted hover:text-ink hover:underline">Beauty Buying Guides</Link></li>
            </ul>
          </nav>
          <nav aria-label="Important pages">
            <h2 className="text-sm font-semibold uppercase tracking-wider">About</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/about" className="text-muted hover:text-ink hover:underline">About Us</Link></li>
              <li><Link href="/editorial-policy" className="text-muted hover:text-ink hover:underline">Editorial Policy</Link></li>
              <li><Link href="/blog" className="text-muted hover:text-ink hover:underline">Blog</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-ink hover:underline">Contact Us</Link></li>
              <li><Link href="/sitemap" className="text-muted hover:text-ink hover:underline">Sitemap</Link></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Legal</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/affiliate-disclosure" className="text-muted hover:text-ink hover:underline">Affiliate Disclosure</Link></li>
              <li><Link href="/privacy-policy" className="text-muted hover:text-ink hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted hover:text-ink hover:underline">Terms and Conditions</Link></li>
              <li><Link href="/cookie-policy" className="text-muted hover:text-ink hover:underline">Cookie Policy</Link></li>
            </ul>
            <p className="mt-4 text-xs text-muted">
              Some links on this site may be affiliate links. See our{" "}
              <Link href="/affiliate-disclosure" className="underline">Affiliate Disclosure</Link>.
            </p>
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-center text-xs text-muted">
          © {year} {SITE_NAME}. All rights reserved. · {SITE_TAGLINE}
        </div>
      </div>
    </footer>
  );
}
