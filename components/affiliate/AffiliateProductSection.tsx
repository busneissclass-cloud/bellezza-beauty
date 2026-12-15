import {
  isAffiliateLive,
  platformName,
  productsByCategory,
  type AffiliateCategory,
  type AffiliateProduct,
} from "@/lib/affiliate";
import AffiliateCTA from "./AffiliateCTA";
import DisclosureNotice from "./DisclosureNotice";
import Reveal from "@/components/Reveal";

const CATEGORY_LABELS: Record<AffiliateCategory, string> = {
  skincare: "Skincare",
  "hair-care": "Hair Care",
  fragrance: "Fragrance",
  "personal-care": "Personal Care",
};

/**
 * "Shop the Routine" / "Recommended Picks" section.
 *
 * Data comes only from lib/affiliate.ts. While a product's url is empty
 * the card shows a disabled "Link coming soon" state; the moment a real
 * affiliate URL is pasted into lib/affiliate.ts the "Check Price" button
 * goes live automatically (sponsored/nofollow, click-tracked).
 * The FTC-style disclosure always renders before the first CTA.
 */
export default function AffiliateProductSection({
  category,
  categories,
  perCategory,
  title = "Shop the Routine",
  intro = "The product types we recommend looking for, and what to check before you buy. Prices and availability are always confirmed on the retailer's own page.",
}: {
  /** Single category (article pages). */
  category?: AffiliateCategory;
  /** Multiple categories (reviews / buying guides / comparisons). */
  categories?: AffiliateCategory[];
  /** Optional cap per category on multi-category pages. */
  perCategory?: number;
  title?: string;
  intro?: string;
}) {
  const cats = categories ?? (category ? [category] : []);
  const products: AffiliateProduct[] = cats.flatMap((c) =>
    perCategory ? productsByCategory(c).slice(0, perCategory) : productsByCategory(c),
  );
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="affiliate-picks-heading" className="mt-12">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">
          Bellezza Beauty Picks
        </p>
        <h2 id="affiliate-picks-heading" className="mt-2 font-display text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{intro}</p>
        <div className="mt-5 max-w-3xl">
          <DisclosureNotice />
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {products.map((product, i) => {
          const live = isAffiliateLive(product);
          return (
            <Reveal key={product.id} delay={(i % 2) * 90} className="h-full">
              <article className="card-lift flex h-full flex-col rounded-2xl border border-line bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                    {CATEGORY_LABELS[product.category]}
                  </p>
                  {live && product.platform ? (
                    <p className="rounded-full bg-sand/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
                      via {platformName(product.platform)}
                    </p>
                  ) : (
                    <p className="rounded-full bg-sand/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Coming soon
                    </p>
                  )}
                </div>
                <h3 className="mt-3 font-display text-xl leading-snug">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.blurb}</p>
                <div className="mt-5">
                  <AffiliateCTA
                    href={product.url}
                    label="Check Price"
                    platform={product.platform}
                    product={product.id}
                  />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
