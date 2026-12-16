import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { PRODUCTS } from "@/lib/products";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Sitemap | Bellezza Beauty",
  description: "A complete list of Bellezza Beauty pages, categories, articles, and products.",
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

const CATEGORIES = [
  { slug: "skincare", label: "Skincare" },
  { slug: "hair-care", label: "Hair Care" },
  { slug: "body-care", label: "Body Care" },
  { slug: "beauty-tools", label: "Beauty Tools" },
  { slug: "lip-care-makeup", label: "Lip Care & Makeup" },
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
          <li key={c.slug}><Link href={`/${c.slug}`} className="text-sage underline hover:text-ink">{c.label}</Link></li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-2xl">Articles</h2>
      <ul className="mt-3 space-y-2">
        {allArticles.map((a) => (
          <li key={a.slug}><Link href={`/blog/${a.slug}`} className="text-sage underline hover:text-ink">{a.title}</Link> <span className="text-sm text-muted">— {a.category}</span></li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-2xl">Products</h2>
      {CATEGORIES.map((c) => {
        const products = PRODUCTS.filter((p) => p.category === c.slug);
        if (products.length === 0) return null;
        return (
          <div key={c.slug}>
            <h3 className="mt-5 font-display text-lg">{c.label}</h3>
            <ul className="mt-2 space-y-2">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.category}/${p.slug}`} className="text-sage underline hover:text-ink">{p.name}</Link>{" "}
                  <span className="text-sm text-muted">— {p.brand}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
