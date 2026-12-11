import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Sitemap | Bellezza Beauty",
  description: "A complete list of Bellezza Beauty pages, categories, and articles.",
  path: "/sitemap",
});

const pages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Search", href: "/search" },
  { label: "Product Reviews", href: "/reviews" },
  { label: "Product Comparisons", href: "/comparisons" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export default function SitemapPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Sitemap" }]} />
      <h1 className="mt-6 font-display text-4xl">Sitemap</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Every page on Bellezza Beauty. The machine-readable XML sitemap for search engines is available at <Link href="/sitemap.xml" className="font-semibold underline">/sitemap.xml</Link>.
      </p>
      <h2 className="mt-8 font-display text-2xl">Pages</h2>
      <ul className="mt-3 space-y-2">
        {pages.map((p) => (
          <li key={p.href}><Link href={p.href} className="text-sage underline hover:text-ink">{p.label}</Link></li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-2xl">Categories</h2>
      <ul className="mt-3 space-y-2">
        {CATEGORIES.map((c) => (
          <li key={c.slug}><Link href={c.href} className="text-sage underline hover:text-ink">{c.name}</Link></li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-2xl">Articles</h2>
      <ul className="mt-3 space-y-2">
        {allArticles.map((a) => (
          <li key={a.slug}><Link href={`/blog/${a.slug}`} className="text-sage underline hover:text-ink">{a.title}</Link> <span className="text-sm text-muted">— {a.category}</span></li>
        ))}
      </ul>
    </div>
  );
}
