import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import Breadcrumbs from "@/components/Breadcrumbs";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "About Bellezza Beauty",
  description:
    "About Bellezza Beauty — a premium beauty publication sharing research-driven skincare, hair care, fragrance, and personal care guides for readers in the United States.",
  path: "/about",
});

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <h1 className="mt-6 font-display text-4xl md:text-5xl">About Bellezza Beauty</h1>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <p>
          Bellezza Beauty is a premium beauty publication for readers in the United States. We publish thoughtful guides on skincare, hair care, fragrance, and personal care — written to help you make better choices, not to sell you more products.
        </p>
        <p>
          Our name comes from the Italian word for beauty, and our approach matches it: elegant, careful, and considered. We believe good beauty advice is research-driven, clearly written, and honest about what it does and does not know.
        </p>
        <h2 className="font-display text-2xl pt-2">What We Do</h2>
        <p>
          We publish in-depth guides, ingredient explainers, product comparisons, and buying guides. Each article is built around a real question readers ask, answered with widely accepted dermatology and beauty-care sources — and we link to those sources so you can check our work.
        </p>
        <h2 className="font-display text-2xl pt-2">What We Do Not Do</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>We do not publish fake reviews, fabricated ratings, or invented test results.</li>
          <li>We do not claim a product was tested unless real testing was done — and when it is, we say so clearly.</li>
          <li>We do not invent prices, product availability, or statistics.</li>
          <li>We do not guarantee rankings, results, or outcomes from any product or routine.</li>
        </ul>
        <h2 className="font-display text-2xl pt-2">How We Make Money</h2>
        <p>
          Bellezza Beauty may earn commissions through affiliate links, and may in future carry display advertising and clearly labelled sponsored content. Affiliate relationships never influence our editorial choices, and every affiliate link is disclosed. Read our <Link href="/affiliate-disclosure" className="font-semibold underline">Affiliate Disclosure</Link> and our <Link href="/editorial-policy" className="font-semibold underline">Editorial Policy</Link> for the full picture.
        </p>
        <h2 className="font-display text-2xl pt-2">Contact</h2>
        <p>
          Questions, corrections, or suggestions? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>. We read every message and correct errors promptly when they are pointed out.
        </p>
      </div>
      <div className="mt-12"><NewsletterForm /></div>
    </div>
  );
}
