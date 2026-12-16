import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Affiliate Disclosure | Bellezza Beauty",
  description:
    "How Bellezza Beauty earns money through affiliate links, including our participation in the Amazon Associates Program.",
  path: "/affiliate-disclosure",
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Affiliate Disclosure" }]} />
      <h1 className="mt-6 font-display text-4xl">Affiliate Disclosure</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 16, 2026.</p>

      <div className="mt-6 space-y-4 border border-line border-l-4 border-l-accent bg-sand/60 px-5 py-4 leading-relaxed text-ink/90">
        <p className="font-semibold text-ink">
          As an Amazon Associate I earn from qualifying purchases.
        </p>
        <p>
          Bellezza Beauty is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
        </p>
      </div>

      <div className="mt-6 space-y-5 leading-relaxed text-ink/90">
        <h2 className="font-display text-2xl pt-4">What This Means for You</h2>
        <p>
          Some links on Bellezza Beauty are affiliate links. When you click one
          and make a qualifying purchase, the retailer may pay us a small
          commission. This never adds anything to what you pay, and it helps
          keep our guides free to read.
        </p>
        <p>
          Affiliate links on this site use sponsored and nofollow link
          attributes, as search engines and affiliate programs require. We do
          not cloak affiliate links or hide where they lead — links go directly
          to the retailer, and product details on the retailer&rsquo;s site are
          the ones that apply to your purchase.
        </p>

        <h2 className="font-display text-2xl pt-4">Editorial Independence</h2>
        <p>
          Affiliate relationships never influence what we recommend. We feature
          products because we believe they are genuinely useful, not because
          they pay a commission, and a product&rsquo;s presence on this site is
          never a promise that it is right for you. Always read the
          manufacturer&rsquo;s directions and ingredient list before use, and
          patch-test new products where the maker advises it. Our{" "}
          <Link href="/editorial-policy" className="font-semibold underline">
            Editorial Policy
          </Link>{" "}
          explains how we research and write our guides.
        </p>

        <h2 className="font-display text-2xl pt-4">Other Affiliate Programs</h2>
        <p>
          In addition to Amazon Associates, Bellezza Beauty may participate in
          other affiliate programs from time to time. The same rules apply to
          every affiliate link on this site, whichever retailer it leads to:
          the link is marked as sponsored, we may earn a commission on
          qualifying purchases, and our opinions remain our own.
        </p>
      </div>

      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Questions about this page? Visit our{" "}
        <Link href="/contact" className="font-semibold underline">
          Contact page
        </Link>
        .
      </p>
    </div>
  );
}
