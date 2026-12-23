"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/affiliate/ProductCard";
import Reveal from "@/components/Reveal";

/**
 * Sub-category filter chips + product grid for category pages.
 * Filtering happens in-page; chips expose aria-pressed state.
 */
export default function CategoryProductGrid({
  products,
  subcategories,
}: {
  products: Product[];
  subcategories: string[];
}) {
  const available = useMemo(
    () => subcategories.filter((s) => products.some((p) => p.subcategory === s)),
    [products, subcategories],
  );
  const [active, setActive] = useState<string>("All");
  const visible = active === "All" ? products : products.filter((p) => p.subcategory === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products by type">
        {["All", ...available].map((sub) => {
          const selected = active === sub;
          return (
            <button
              key={sub}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(sub)}
              className={`btn-press min-h-[44px] rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${selected ? "animate-pop shadow-md shadow-accent/40" : ""} ${
                selected
                  ? "border-accent bg-accent text-ink"
                  : "border-line bg-card text-muted hover:border-accent hover:text-ink"
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing {visible.length} product{visible.length === 1 ? "" : "s"}
        {active === "All" ? "" : ` in ${active}`}.
      </p>

      <div key={active} className="animate-grid-in mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product, i) => (
          <Reveal key={`${product.category}-${product.slug}`} delay={(i % 3) * 90} variant={i % 3 === 1 ? "scale-in" : "fade-up"} className="flex">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
