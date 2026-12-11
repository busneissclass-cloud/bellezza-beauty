import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Affiliate Disclosure | Bellezza Beauty",
  description: "How Bellezza Beauty earns money through affiliate links — and the honest status of our affiliate program applications, including the Awin rejection.",
  path: "/affiliate-disclosure",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Affiliate Disclosure" }]} />
      <h1 className="mt-6 font-display text-4xl">Affiliate Disclosure</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 11 December 2026.</p>
      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">Affiliate Links</h2>
        <p>Some links on Bellezza Beauty may be affiliate links. If you click one and make a purchase, we may earn a commission at no extra cost to you. Affiliate links on this site use sponsored and nofollow link attributes, as search engines and affiliate programs require.</p>
        <h2 className="font-display text-2xl pt-4">Current Status — Please Read</h2>
        <p>As of December 2026, Bellezza Beauty has NO approved affiliate program membership. Our application to Awin was reviewed and rejected on 11 December 2026, and we have not yet applied to Amazon Associates, Impact, or CJ Affiliate. That means no affiliate links are currently live on this site, and no product card or button on this site links to a retailer for a commission. When a program approves us, links will be added only with verified URLs, and this page will be updated.</p>
        <h2 className="font-display text-2xl pt-4">Editorial Independence</h2>
        <p>Affiliate relationships never influence what we recommend. We recommend products because we believe they are genuinely useful, not because they pay a commission. Our Editorial Policy explains this in full.</p>
        <h2 className="font-display text-2xl pt-4">Amazon Associates</h2>
        <p>If Bellezza Beauty joins the Amazon Associates Program in future, we will add the required Amazon Associates disclosure here and near Amazon links, as the program requires.</p>
        <h2 className="font-display text-2xl pt-4">No Cloaking</h2>
        <p>We do not cloak affiliate links or hide their destination. Links go directly to the retailer.</p>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our <Link href="/contact" className="font-semibold underline">Contact page</Link>.
      </p>
    </div>
  );
}
