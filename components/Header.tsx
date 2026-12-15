"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, Sparkles, X } from "lucide-react";
import { CATEGORIES, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const NAV = [
  { label: "Skincare", href: "/skincare" },
  { label: "Hair Care", href: "/hair-care" },
  { label: "Fragrance", href: "/fragrance" },
  { label: "Personal Care", href: "/personal-care" },
  { label: "Reviews", href: "/reviews" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const TICKER = [
  SITE_TAGLINE,
  "Skincare",
  "Hair Care",
  "Fragrance",
  "Personal Care",
  "Product Reviews",
  "Beauty Buying Guides",
  "Beauty Begins With Better Choices",
];

function LogoMark() {
  return (
    <span className="relative grid h-11 w-11 shrink-0 place-items-center" aria-hidden>
      <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-accent/70" />
      <span className="absolute inset-[5px] rounded-full bg-gradient-to-br from-sand via-cream to-accent/50 shadow-inner" />
      <span className="font-display relative text-xl font-bold text-ink">B</span>
      <Sparkles className="animate-pulse-soft absolute -right-1 -top-1 h-3.5 w-3.5 text-accent-dark" />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));

  return (
    <>
      {/* Announcement marquee — scrolls away, header below stays sticky */}
      <div className="gradient-pan bg-gradient-to-r from-ink via-sage to-ink text-cream">
        <div className="marquee py-2" aria-label={SITE_TAGLINE}>
          <div className="marquee-track" style={{ "--marquee-duration": "38s" } as React.CSSProperties}>
            {[0, 1].map((half) => (
              <span key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
                {TICKER.map((item) => (
                  <span
                    key={`${half}-${item}`}
                    className="flex items-center gap-6 pr-6 text-[11px] font-semibold uppercase tracking-[0.22em]"
                  >
                    {item}
                    <Sparkles className="h-3 w-3 text-accent" aria-hidden />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "border-line/80 bg-cream/85 shadow-[0_14px_36px_-18px_rgba(41,37,34,0.35)]"
            : "border-line bg-cream/95"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-500 ${
              scrolled ? "h-14" : "h-[4.5rem]"
            }`}
          >
            <Link href="/" className="group flex items-center gap-3" aria-label="Bellezza Beauty — home">
              <LogoMark />
              <span className="flex flex-col leading-none">
                <span className="text-shimmer-ink font-display text-2xl font-bold tracking-wide">
                  {SITE_NAME}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted">
                  Beauty, explained beautifully
                </span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
              <div
                className="relative"
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={dropOpen}
                  aria-haspopup="true"
                  onClick={() => setDropOpen((v) => !v)}
                  onKeyDown={(e) => e.key === "Escape" && setDropOpen(false)}
                  className="link-underline flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent-dark"
                >
                  Categories
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${dropOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                {dropOpen && (
                  <div className="animate-drop-in absolute left-0 top-full w-72 pt-3">
                    <div className="overflow-hidden rounded-xl border border-line bg-card/95 p-2 shadow-xl shadow-ink/10 backdrop-blur">
                      {CATEGORIES.map((c) => (
                        <Link
                          key={c.slug}
                          href={c.href}
                          className="group block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-cream"
                        >
                          <span className="font-medium text-ink transition-colors group-hover:text-accent-dark">
                            {c.name}
                          </span>
                          <span className="block text-xs text-muted">
                            {c.description.slice(0, 70)}…
                          </span>
                        </Link>
                      ))}
                      <Link
                        href="/comparisons"
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-cream"
                      >
                        Product Comparisons
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`link-underline text-sm font-medium transition-colors hover:text-accent-dark ${
                    isActive(n.href) ? "is-active text-accent-dark" : "text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
                aria-expanded={searchOpen}
                className="icon-lift rounded-full border border-line bg-card p-2 text-ink hover:border-accent hover:text-accent-dark"
              >
                <Search className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="icon-lift rounded-full border border-line bg-card p-2 text-ink hover:border-accent lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <form action="/search" method="get" role="search" className="animate-search-expand flex gap-2 pb-4">
              <label htmlFor="header-search" className="sr-only">
                Search Bellezza Beauty
              </label>
              <input
                ref={searchInputRef}
                id="header-search"
                name="q"
                type="search"
                required
                placeholder="Search skincare, hair care, fragrance…"
                className="w-full rounded-full border border-line bg-card px-5 py-2.5 text-sm shadow-inner transition-colors focus:border-sage focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shine shrink-0 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage"
              >
                Search
              </button>
            </form>
          )}
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile navigation" className="animate-slide-down border-t border-line bg-cream/95 backdrop-blur lg:hidden">
            <ul className="mx-auto max-w-6xl px-4 py-3">
              {NAV.map((n, i) => (
                <li key={n.href} className="animate-fade-up" style={{ animationDelay: `${i * 45}ms` }}>
                  <Link
                    href={n.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`block border-b border-line py-3 text-sm font-medium transition-colors hover:text-accent-dark ${
                      isActive(n.href) ? "text-accent-dark" : ""
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="animate-fade-up" style={{ animationDelay: `${NAV.length * 45}ms` }}>
                <Link
                  href="/comparisons"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-line py-3 text-sm font-medium transition-colors hover:text-accent-dark"
                >
                  Product Comparisons
                </Link>
              </li>
              <li className="animate-fade-up" style={{ animationDelay: `${(NAV.length + 1) * 45}ms` }}>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium transition-colors hover:text-accent-dark"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
