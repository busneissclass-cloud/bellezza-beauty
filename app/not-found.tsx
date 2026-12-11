import Link from "next/link";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Page Not Found — Bellezza Beauty",
  description: "The page you are looking for does not exist or has moved. Explore Bellezza Beauty guides, categories, and articles instead.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="font-display text-7xl">404</p>
      <h1 className="mt-4 font-display text-3xl">This page could not be found.</h1>
      <p className="mx-auto mt-4 max-w-lg leading-relaxed text-muted">
        The page you are looking for does not exist or has moved. Try one of the links below, or use search to find what you need.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">Go to Homepage</Link>
        <Link href="/blog" className="border border-ink px-6 py-3 text-sm font-semibold hover:bg-sand">Browse the Blog</Link>
        <Link href="/search" className="border border-ink px-6 py-3 text-sm font-semibold hover:bg-sand">Search the Site</Link>
      </div>
    </div>
  );
}
