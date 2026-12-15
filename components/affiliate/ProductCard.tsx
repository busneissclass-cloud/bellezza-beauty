import AffiliateCTA from "./AffiliateCTA";

// Product recommendation card. Affiliate URLs are configurable and default to
// EMPTY — when no URL is configured, the card renders educational guidance
// with NO link at all (never a fake or invented link).
export interface ProductCardProps {
  productName: string;
  brand: string;
  description: string;
  benefits: string[];
  limitations: string[];
  suitableFor: string;
  affiliateUrl?: string; // leave empty until a real, verified affiliate URL exists
  priceNote?: string; // only a verified, current price may be shown — otherwise omit
}

export default function ProductCard({ productName, brand, description, benefits, limitations, suitableFor, affiliateUrl, priceNote }: ProductCardProps) {
  return (
    <div className="card-lift rounded-2xl border border-line bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-sage">{brand}</p>
      <h3 className="mt-1 font-display text-xl">{productName}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      {priceNote && <p className="mt-2 text-sm"><strong>Price:</strong> {priceNote}</p>}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold">What we like</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">
            {benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Things to know</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">
            {limitations.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </div>
      <p className="mt-3 text-sm"><strong>Best for:</strong> {suitableFor}</p>
      <div className="mt-4">
        <AffiliateCTA href={affiliateUrl} label="Check Price" product={productName} />
      </div>
    </div>
  );
}
