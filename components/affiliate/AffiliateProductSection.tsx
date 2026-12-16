import Link from "next/link";
import {
  productsByCategory,
  productsBySubcategory,
  type Product,
} from "@/lib/products";
import ProductCard from "./ProductCard";
import Reveal from "@/components/Reveal";

/** Legacy category slugs that merged into Body Care. */
const LEGACY_CATEGORIES: Record<string, string> = {
  fragrance: "body-care",
  "personal-care": "body-care",
};

function normalise(category: string): string {
  return LEGACY_CATEGORIES[category] ?? category;
}

/**
 * Product picks section. Renders an explicit `products` list, or products
 * by `category` / `categories` (optionally narrowed by `subcategory`,
 * capped by `perCategory` / `limit`). Data comes only from lib/products.ts.
 * A short disclosure line always renders above the cards.
 */
export default function AffiliateProductSection({
  category,
  categories,
  subcategory,
  products: explicit,
  perCategory,
  limit,
  title = "Shop the Routine",
  intro = "Products we recommend looking at, and what to check before you buy. Prices and availability are always confirmed on the retailer's own page.",
}: {
  /** Single category slug (article pages). */
  category?: string;
  /** Multiple category slugs (reviews / buying guides / comparisons). */
  categories?: string[];
  /** Optional subcategory within `category`, e.g. "Serums". */
  subcategory?: string;
  /** Explicit product list — takes precedence over category props. */
  products?: Product[];
  /** Optional cap per category on multi-category pages. */
  perCategory?: number;
  /** Optional overall cap. */
  limit?: number;
  title?: string;
  intro?: string;
}) {
  let products: Product[];
  if (explicit) {
    products = explicit;
  } else if (category && subcategory) {
    products = productsBySubcategory(normalise(category), subcategory);
  } else {
    const cats = (categories ?? (category ? [category] : [])).map(normalise);
    const seen = new Set<string>();
    products = cats.flatMap((c) => {
      const list = productsByCategory(c).filter((p) => !seen.has(p.slug));
      list.forEach((p) => seen.add(p.slug));
      return perCategory ? list.slice(0, perCategory) : list;
    });
  }
  if (limit) products = products.slice(0, limit);
  if (products.length === 0) return null;

  const headingId = `picks-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={headingId} className="mt-12">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">
          Bellezza Beauty Picks
        </p>
        <h2 id={headingId} className="mt-2 font-display text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{intro}</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          <strong className="text-ink">Affiliate disclosure:</strong> Some links on this page may
          be affiliate links. If you buy through them, Bellezza Beauty may earn a commission at no
          extra cost to you.{" "}
          <Link href="/affiliate-disclosure" className="underline">
            Read our full disclosure
          </Link>
          .
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, i) => (
          <Reveal key={`${product.category}-${product.slug}`} delay={(i % 3) * 90} className="flex">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
