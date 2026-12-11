import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Editorial Policy | Bellezza Beauty",
  description: "How Bellezza Beauty researches, writes, reviews, and corrects its content — and how we keep editorial work independent from advertising and affiliate revenue.",
  path: "/editorial-policy",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Editorial Policy" }]} />
      <h1 className="mt-6 font-display text-4xl">Editorial Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 11 December 2026.</p>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">Our Mission</h2>
        <p>Bellezza Beauty exists to help readers in the United States make better beauty choices. We publish guides, ingredient explainers, comparisons, and buying advice that are genuinely useful, clearly written, and based on widely accepted sources.</p>
        <h2 className="font-display text-2xl pt-4">How We Research</h2>
        <p>Our editors start from authoritative sources — including dermatology guidance from the American Academy of Dermatology, the U.S. Food and Drug Administration, and peer-reviewed research indexed in the National Library of Medicine — and we link to those sources so readers can verify our claims. We do not invent statistics, and we do not present marketing claims as facts.</p>
        <h2 className="font-display text-2xl pt-4">Testing vs. Research</h2>
        <p>We clearly distinguish researched recommendations from hands-on testing. An article that is based on research says so. A review that is based on hands-on testing will describe what was tested, how, and for how long. We never claim a product was tested when it was not, and we never invent reviews, ratings, or customer testimonials.</p>
        <h2 className="font-display text-2xl pt-4">Independence From Revenue</h2>
        <p>Affiliate commissions, advertising, and sponsored content never influence our editorial choices. Editors do not see commission rates before writing, and no advertiser or affiliate partner can pay to change a recommendation. Sponsored content is always clearly labelled, and affiliate links are always disclosed.</p>
        <h2 className="font-display text-2xl pt-4">Corrections</h2>
        <p>We correct errors promptly. If you spot a mistake, contact us through the Contact page with the article title and the correction. Significant corrections are noted on the article itself.</p>
        <h2 className="font-display text-2xl pt-4">Product Information</h2>
        <p>Prices, availability, and product features change. We do not publish prices unless they are verified and current at the time of writing, and we never invent them. If a product link is out of date, please tell us.</p>
        <h2 className="font-display text-2xl pt-4">Medical Disclaimer</h2>
        <p>Our content is educational. It is not medical advice and does not replace professional care. If you have a skin, scalp, or health concern, consult a qualified professional such as a dermatologist.</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>.
      </p>
    </div>
  );
}
