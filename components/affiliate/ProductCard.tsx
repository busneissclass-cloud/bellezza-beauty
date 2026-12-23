"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Heart, Pin } from "lucide-react";
import { productPath, type Product } from "@/lib/products";
import { CATEGORIES, canonical } from "@/lib/site";
import AffiliateCTA from "./AffiliateCTA";

const FAVOURITES_KEY = "bellezza-favourites";
const FAVOURITES_EVENT = "bellezza-favourites-changed";

function readFavourites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVOURITES_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** Heart toggle persisted in localStorage under `bellezza-favourites`. */
export function FavouriteButton({ product, className = "" }: { product: Product; className?: string }) {
  const id = `${product.category}/${product.slug}`;
  const [favourite, setFavourite] = useState(false);
  const [pop, setPop] = useState(0);

  useEffect(() => {
    const sync = () => setFavourite(readFavourites().includes(id));
    sync();
    window.addEventListener(FAVOURITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVOURITES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [id]);

  const toggle = useCallback(() => {
    const current = readFavourites();
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    try {
      window.localStorage.setItem(FAVOURITES_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable (private mode): still update this button.
    }
    setFavourite(next.includes(id));
    setPop((n) => n + 1);
    window.dispatchEvent(new Event(FAVOURITES_EVENT));
  }, [id]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={favourite}
      aria-label={
        favourite
          ? `Remove ${product.brand} ${product.name} from favourites`
          : `Save ${product.brand} ${product.name} to favourites`
      }
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-sm shadow-ink/10 backdrop-blur transition-transform hover:scale-105 ${className}`}
    >
      <Heart
        key={pop}
        className={`h-5 w-5 ${pop > 0 ? "animate-heart-pop" : ""} ${favourite ? "fill-accent-dark text-accent-dark" : "text-ink"}`}
        aria-hidden
      />
    </button>
  );
}

/**
 * Pinterest Save button. The pin always links to the Nolysora
 * product page — never directly to an affiliate link.
 */
export function PinterestSaveButton({ product, className = "" }: { product: Product; className?: string }) {
  const params = new URLSearchParams({
    url: canonical(productPath(product)),
    media: canonical(product.image),
    description: `${product.brand} ${product.name} — ${product.benefit}`,
  });
  return (
    <a
      href={`https://www.pinterest.com/pin/create/button/?${params.toString()}`}
      target="_blank"
      rel="noopener"
      aria-label={`Save ${product.brand} ${product.name} on Pinterest`}
      className={`pin-save inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-ink shadow-sm shadow-ink/10 backdrop-blur hover:scale-105 ${className}`}
    >
      <Pin className="h-4 w-4 text-accent-dark" aria-hidden />
      Save
    </a>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const category = CATEGORIES.find((c) => c.slug === product.category);
  const href = productPath(product);
  return (
    <article className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
      <div className="relative overflow-hidden">
        <Link href={href} className="block" aria-label={`${product.brand} ${product.name}`}>
          <Image
            src={product.image}
            alt={product.image_alt}
            width={800}
            height={600}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
            className="card-media aspect-[4/3] w-full object-cover"
          />
        </Link>
        <FavouriteButton product={product} className="absolute right-3 top-3" />
        <PinterestSaveButton product={product} className="absolute bottom-3 left-3" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <Link
              href={category.href}
              className="rounded-full bg-sand/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink hover:bg-sand"
            >
              {category.name}
            </Link>
          )}
          <span className="text-[11px] font-semibold uppercase tracking-wider text-sage">
            {product.subcategory}
          </span>
        </div>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">{product.brand}</p>
        <h3 className="mt-1 font-display text-xl leading-snug">
          <Link href={href} className="link-underline transition-colors group-hover:text-accent-dark">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.benefit}</p>
        <div className="mt-5">
          <AffiliateCTA
            href={product.affiliate_link}
            product={`${product.brand} ${product.name}`}
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
