"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

/* Header nav: the five product categories plus Blog. */
const NAV = [
  { label: "Skincare", href: "/skincare" },
  { label: "Hair Care", href: "/hair-care" },
  { label: "Body Care", href: "/body-care" },
  { label: "Beauty Tools", href: "/beauty-tools" },
  { label: "Lip Care & Makeup", href: "/lip-care-makeup" },
  { label: "Blog", href: "/blog" },
];

const CATEGORY_LABELS: Record<string, string> = {
  skincare: "Skincare",
  "hair-care": "Hair Care",
  "body-care": "Body Care",
  "beauty-tools": "Beauty Tools",
  "lip-care-makeup": "Lip Care & Makeup",
};

/* Minimal shapes from the shared lib/products + lib/articles contract.
   The search functions are loaded lazily on first open so the product
   and article data stays out of every page's initial JS bundle. */
interface ProductHit {
  slug: string;
  name: string;
  brand: string;
  category: string;
  subcategory?: string;
}
interface ArticleHit {
  slug: string;
  title: string;
  category: string;
}
interface SearchFns {
  searchProducts: (q: string) => ProductHit[];
  searchArticles: (q: string) => ArticleHit[];
}

interface ResultItem {
  id: string;
  href: string;
  label: string;
  sublabel: string;
  group: "Products" | "Guides";
}

const MAX_RESULTS = 8;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [resultsOpen, setResultsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [searchFns, setSearchFns] = useState<SearchFns | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    if (!searchFns) {
      let cancelled = false;
      Promise.all([import("@/lib/products"), import("@/lib/articles")])
        .then(([products, articles]) => {
          if (!cancelled) {
            setSearchFns({
              searchProducts: products.searchProducts,
              searchArticles: articles.searchArticles,
            });
          }
        })
        .catch(() => {
          /* Live results are an enhancement; the form still submits
             to /search if the chunk fails to load. */
        });
      return () => {
        cancelled = true;
      };
    }
  }, [searchOpen, searchFns]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setResultsOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }, [pathname]);

  const results = useMemo<ResultItem[]>(() => {
    const q = query.trim();
    if (!searchFns || q.length < 2) return [];
    const products = searchFns.searchProducts(q).map<ResultItem>((p) => ({
      id: `product-${p.category}-${p.slug}`,
      href: `/${p.category}/${p.slug}`,
      label: p.name,
      sublabel: [p.brand, CATEGORY_LABELS[p.category] ?? p.category]
        .filter(Boolean)
        .join(" · "),
      group: "Products",
    }));
    const articles = searchFns.searchArticles(q).map<ResultItem>((a) => ({
      id: `article-${a.slug}`,
      href: `/blog/${a.slug}`,
      label: a.title,
      sublabel: a.category,
      group: "Guides",
    }));
    /* Share the slots between groups, then let either fill leftovers. */
    const half = Math.ceil(MAX_RESULTS / 2);
    const picked = [
      ...products.slice(0, half),
      ...articles.slice(0, MAX_RESULTS - Math.min(products.length, half)),
    ];
    if (picked.length < MAX_RESULTS) {
      picked.push(...products.slice(half, half + (MAX_RESULTS - picked.length)));
    }
    return picked.slice(0, MAX_RESULTS);
  }, [query, searchFns]);

  const showResults = searchOpen && resultsOpen && query.trim().length >= 2;

  function closeResults() {
    setResultsOpen(false);
    setActiveIndex(-1);
  }

  function onSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      if (showResults) {
        e.preventDefault();
        closeResults();
      } else {
        setSearchOpen(false);
      }
      return;
    }
    if (!showResults || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === "Enter" && activeIndex >= 0 && results[activeIndex]) {
      e.preventDefault();
      router.push(results[activeIndex].href);
    }
  }

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(`${href}/`);

  const groups: ResultItem["group"][] = ["Products", "Guides"];

  return (
    <header
      className={`sticky top-0 z-50 text-cream transition-all duration-500 ${
        scrolled
          ? "bg-ink/92 shadow-[0_18px_40px_-18px_rgba(41,37,34,0.65)] backdrop-blur-md"
          : "bg-ink"
      }`}
    >
      {/* Thin gold line across the top */}
      <div className="gradient-pan h-[3px] bg-gradient-to-r from-accent via-sand to-accent" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Centered logo */}
        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link
            href="/"
            className="group flex min-h-11 flex-col items-center justify-center leading-none transition-transform duration-500 hover:scale-[1.03]"
            aria-label="Nolysora — home"
          >
            <span className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-full border border-accent/70 font-display text-base font-bold text-sand transition-transform duration-500 group-hover:rotate-[360deg]"
                aria-hidden
              >
                N
              </span>
              <span className="text-shimmer font-display text-3xl font-bold tracking-wide">
                {SITE_NAME}
              </span>
            </span>
            <span className="mt-2 text-[10px] uppercase tracking-[0.34em] text-sand/80">
              Discover Your Beauty
            </span>
          </Link>

          {/* Search + mobile menu — right side */}
          <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? "Close search" : "Search"}
              aria-expanded={searchOpen}
              aria-controls="header-search-panel"
              className="icon-lift tap-target grid place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-accent hover:text-sand"
            >
              {searchOpen ? <X className="h-4 w-4" aria-hidden /> : <Search className="h-4 w-4" aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="icon-lift tap-target grid place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-accent hover:text-sand lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Desktop nav — five categories + Blog */}
        <nav aria-label="Main navigation" className="hidden justify-center border-t border-cream/10 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`link-underline flex min-h-11 items-center px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-sand ${
                isActive(n.href) ? "is-active text-sand" : "text-cream/90"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {searchOpen && (
          <div
            id="header-search-panel"
            className="animate-search-expand relative pb-4"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                closeResults();
              }
            }}
          >
            <form action="/search" method="get" role="search" className="flex gap-2">
              <label htmlFor="header-search" className="sr-only">
                Search products and guides
              </label>
              <input
                ref={searchInputRef}
                id="header-search"
                name="q"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setResultsOpen(true);
                  setActiveIndex(-1);
                }}
                onFocus={() => setResultsOpen(true)}
                onKeyDown={onSearchKeyDown}
                role="combobox"
                aria-expanded={showResults}
                aria-controls="header-search-results"
                aria-activedescendant={
                  showResults && activeIndex >= 0 ? results[activeIndex]?.id : undefined
                }
                aria-autocomplete="list"
                placeholder="Search products and guides…"
                className="min-h-11 w-full rounded-full border border-cream/25 bg-cream px-5 py-2.5 text-sm text-ink shadow-inner transition-colors placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shine min-h-11 shrink-0 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sand"
              >
                Search
              </button>
            </form>

            <p aria-live="polite" className="sr-only">
              {showResults
                ? results.length > 0
                  ? `${results.length} suggestion${results.length === 1 ? "" : "s"} available. Use the arrow keys to browse, or press Enter to see all results.`
                  : `No suggestions for ${query.trim()}. Press Enter to search anyway.`
                : ""}
            </p>

            {showResults && (
              <div className="animate-drop-in absolute inset-x-0 top-full z-50 -mt-2 overflow-hidden rounded-2xl border border-line bg-card text-ink shadow-[0_28px_60px_-20px_rgba(41,37,34,0.45)]">
                {results.length > 0 ? (
                  <>
                    <div
                      id="header-search-results"
                      role="listbox"
                      aria-label="Search suggestions"
                      className="max-h-[min(24rem,70vh)] overflow-y-auto py-2"
                    >
                      {groups.map((group) => {
                        const items = results.filter((r) => r.group === group);
                        if (items.length === 0) return null;
                        return (
                          <div key={group} role="group" aria-label={group}>
                            <p
                              aria-hidden
                              className="px-5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sage"
                            >
                              {group}
                            </p>
                            {items.map((item) => {
                              const index = results.indexOf(item);
                              const highlighted = index === activeIndex;
                              return (
                                <Link
                                  key={item.id}
                                  id={item.id}
                                  href={item.href}
                                  role="option"
                                  aria-selected={highlighted}
                                  onMouseEnter={() => setActiveIndex(index)}
                                  onClick={closeResults}
                                  className={`flex min-h-11 flex-col justify-center px-5 py-2 transition-colors ${
                                    highlighted ? "bg-sand/70" : "hover:bg-sand/50"
                                  }`}
                                >
                                  <span className="text-sm font-semibold leading-snug">{item.label}</span>
                                  {item.sublabel && (
                                    <span className="mt-0.5 text-xs text-muted">{item.sublabel}</span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                    <Link
                      href={`/search?q=${encodeURIComponent(query.trim())}`}
                      onClick={closeResults}
                      className="flex min-h-11 items-center justify-between border-t border-line bg-cream px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sand/60"
                    >
                      See all results for &ldquo;{query.trim()}&rdquo;
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </>
                ) : (
                  <p className="px-5 py-4 text-sm text-muted">
                    No matches for &ldquo;{query.trim()}&rdquo; yet — try a broader term, or press
                    Enter to search anyway.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile menu — same six links */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="animate-slide-down border-t border-cream/10 lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {NAV.map((n, i) => (
              <li key={n.href} className="animate-fade-up" style={{ animationDelay: `${i * 45}ms` }}>
                <Link
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`flex min-h-11 items-center border-b border-cream/10 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:text-sand ${
                    isActive(n.href) ? "text-sand" : "text-cream/90"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
