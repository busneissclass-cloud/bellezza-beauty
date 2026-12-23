import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_TAGLINE, SITE_URL, SOCIAL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description:
    "Nolysora is a premium beauty publication sharing thoughtful skincare, hair care, body care, beauty tool, and lip care guides with honest product recommendations for readers in the United States.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: "Thoughtful beauty guides, skincare insights, hair care advice, and product recommendations.",
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/images/og-default.svg`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_TAGLINE },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  slogan: SITE_TAGLINE,
  sameAs: [SOCIAL.pinterest, SOCIAL.instagram, SOCIAL.facebook],
};
const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en-US",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL.replace(/\/$/, "")}/search?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={[orgLd, siteLd]} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {/* Amazon Associates disclosure — required on every page,
              clearly visible above the page content. */}
          <div className="border-b border-line bg-sand/60">
            <p className="mx-auto max-w-6xl px-4 py-2 text-center text-[13px] leading-relaxed text-ink/85">
              As an Amazon Associate I earn from qualifying purchases.{" "}
              <Link
                href="/affiliate-disclosure"
                className="font-semibold text-ink underline decoration-accent-dark decoration-1 underline-offset-4 transition-colors hover:text-sage"
              >
                Affiliate Disclosure
              </Link>
            </p>
          </div>
          <div className="page-enter">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
