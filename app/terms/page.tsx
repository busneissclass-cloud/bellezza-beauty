import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Terms and Conditions | Bellezza Beauty",
  description: "The terms that apply when you use Bellezza Beauty. Last updated 11 December 2026.",
  path: "/terms",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
      <h1 className="mt-6 font-display text-4xl">Terms and Conditions</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 11 December 2026.</p>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">Acceptance</h2>
        <p>By using Bellezza Beauty, you accept these terms. If you do not accept them, please do not use the site.</p>
        <h2 className="font-display text-2xl pt-4">Content</h2>
        <p>All content on this site is provided for general educational purposes. It is not medical, legal, or professional advice. We aim for accuracy, but we do not guarantee that content is complete, current, or free of errors.</p>
        <h2 className="font-display text-2xl pt-4">No Guarantees</h2>
        <p>We do not guarantee any result from following our guides, using any product we mention, or following any routine. Results vary by person, skin, hair, and circumstance.</p>
        <h2 className="font-display text-2xl pt-4">Affiliate Links and Advertising</h2>
        <p>Some links may be affiliate links, and the site may carry advertising in future. See our Affiliate Disclosure for details.</p>
        <h2 className="font-display text-2xl pt-4">Intellectual Property</h2>
        <p>All content on Bellezza Beauty, including text and artwork, is owned by Bellezza Beauty unless otherwise stated. You may share links to our articles, but you may not reproduce our content in full without permission.</p>
        <h2 className="font-display text-2xl pt-4">Acceptable Use</h2>
        <p>Do not use this site to break the law, to attempt to access systems without authorization, or to submit spam or malicious content through any form.</p>
        <h2 className="font-display text-2xl pt-4">Liability</h2>
        <p>To the maximum extent permitted by law, Bellezza Beauty is not liable for any loss or damage arising from your use of the site or reliance on its content.</p>
        <h2 className="font-display text-2xl pt-4">Changes</h2>
        <p>We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms.</p>
        <h2 className="font-display text-2xl pt-4">Contact</h2>
        <p>Business address and legal identity: [to be provided by owner].</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>.
      </p>
    </div>
  );
}
