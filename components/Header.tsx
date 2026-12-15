"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

/* Sirf 5 pages header mein — baaki sab footer mein hain. */
const NAV = [
  { label: "Skincare", href: "/skincare" },
  { label: "Hair Care", href: "/hair-care" },
  { label: "Fragrance", href: "/fragrance" },
  { label: "Personal Care", href: "/personal-care" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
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
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 bg-ink text-cream transition-shadow duration-500 ${
        scrolled ? "shadow-[0_18px_40px_-18px_rgba(41,37,34,0.65)]" : ""
      }`}
    >
      {/* Upar wali patli gold line */}
      <div className="gradient-pan h-[3px] bg-gradient-to-r from-accent via-sand to-accent" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Logo — center mein */}
        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link
            href="/"
            className="group flex flex-col items-center leading-none"
            aria-label="Bellezza Beauty — home"
          >
            <span className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-full border border-accent/70 font-display text-base font-bold text-sand transition-transform duration-500 group-hover:rotate-[360deg]"
                aria-hidden
              >
                B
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
              aria-label="Search"
              aria-expanded={searchOpen}
              className="icon-lift rounded-full border border-cream/25 p-2 text-cream transition-colors hover:border-accent hover:text-sand"
            >
              <Search className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="icon-lift rounded-full border border-cream/25 p-2 text-cream transition-colors hover:border-accent hover:text-sand lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Sirf 5 pages — center nav */}
        <nav aria-label="Main navigation" className="hidden justify-center border-t border-cream/10 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`link-underline px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors hover:text-sand ${
                isActive(n.href) ? "is-active text-sand" : "text-cream/90"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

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
              className="w-full rounded-full border border-cream/25 bg-cream px-5 py-2.5 text-sm text-ink shadow-inner transition-colors focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="btn-shine shrink-0 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sand"
            >
              Search
            </button>
          </form>
        )}
      </div>

      {/* Mobile menu — sirf wahi 5 pages */}
      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="animate-slide-down border-t border-cream/10 lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {NAV.map((n, i) => (
              <li key={n.href} className="animate-fade-up" style={{ animationDelay: `${i * 45}ms` }}>
                <Link
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`block border-b border-cream/10 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:text-sand ${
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
