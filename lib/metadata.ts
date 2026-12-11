import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_URL, canonical } from "./site";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const url = canonical(opts.path);
  return {
    // absolute: the title already contains the brand name where wanted;
    // this prevents the layout template from appending "| Bellezza Beauty" twice.
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: opts.title,
      description: opts.description,
      url,
      images: [{ url: canonical(opts.image ?? "/images/og-default.svg"), width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [canonical(opts.image ?? "/images/og-default.svg")],
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const DEFAULT_OG = `${SITE_URL}/images/og-default.svg`;
export { SITE_TAGLINE };
