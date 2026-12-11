"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { CATEGORIES, SITE_NAME } from "@/lib/site";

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

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex flex-col leading-none" aria-label="Bellezza Beauty — home">
            <span className="font-display text-2xl font-bold tracking-wide text-ink">{SITE_NAME}</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted">Beauty, explained beautifully</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            <div className="relative" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
              <button type="button" aria-expanded={dropOpen} aria-haspopup="true"
                onClick={() => setDropOpen((v) => !v)}
                className="flex items-center gap-1 text-sm font-medium text-ink hover:text-accent-dark">
                Categories <ChevronDown className="h-4 w-4" aria-hidden />
              </button>
              {dropOpen && (
                <div className="absolute left-0 top-full w-64 border border-line bg-card p-2 shadow-lg">
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} href={c.href} className="block px-3 py-2 text-sm hover:bg-cream">
                      <span className="font-medium text-ink">{c.name}</span>
                      <span className="block text-xs text-muted">{c.description.slice(0, 70)}…</span>
                    </Link>
                  ))}
                  <Link href="/comparisons" className="block px-3 py-2 text-sm font-medium text-ink hover:bg-cream">Product Comparisons</Link>
                </div>
              )}
            </div>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-sm font-medium text-ink hover:text-accent-dark">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-label="Search" aria-expanded={searchOpen}
              className="rounded-full border border-line bg-card p-2 text-ink hover:border-accent">
              <Search className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" onClick={() => setMobileOpen((v) => !v)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}
              className="rounded-full border border-line bg-card p-2 text-ink lg:hidden">
              {mobileOpen ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <form action="/search" method="get" role="search" className="flex gap-2 pb-4">
            <label htmlFor="header-search" className="sr-only">Search Bellezza Beauty</label>
            <input id="header-search" name="q" type="search" required placeholder="Search skincare, hair care, fragrance…"
              className="w-full border border-line bg-card px-4 py-2 text-sm focus:border-sage focus:outline-none" />
            <button type="submit" className="shrink-0 bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-sage">Search</button>
          </form>
        )}
      </div>
      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-line bg-cream lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setMobileOpen(false)} className="block border-b border-line py-3 text-sm font-medium">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/comparisons" onClick={() => setMobileOpen(false)} className="block border-b border-line py-3 text-sm font-medium">Product Comparisons</Link></li>
            <li><Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium">Contact</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
