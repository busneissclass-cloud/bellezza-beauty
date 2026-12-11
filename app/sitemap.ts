import type { MetadataRoute } from "next";
import { allArticles } from "@/lib/articles";
import { CATEGORIES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // NOTE: /search is intentionally excluded — it is noindex and must not appear in the sitemap.
  const staticPages = [
    "", "/about", "/contact", "/blog", "/skincare", "/hair-care",
    "/fragrance", "/personal-care", "/reviews", "/comparisons", "/buying-guides",
    "/editorial-policy", "/affiliate-disclosure", "/privacy-policy", "/terms",
    "/cookie-policy", "/sitemap",
  ];
  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p || "/"}`,
      lastModified: new Date("2026-12-11"),
      changeFrequency: (p === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "" ? 1 : 0.8,
    })),
    ...allArticles.map((a) => ({
      url: `${SITE_URL}/blog/${a.slug}`,
      lastModified: new Date(a.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
