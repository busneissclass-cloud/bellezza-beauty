"use client";

/**
 * Affiliate CTA button.
 * - No URL configured  -> disabled "Link coming soon" state (never a fake/dead link).
 * - Real URL configured -> live button with sponsored/nofollow rel attributes,
 *   data attributes for tracking, and a gtag affiliate_click event if
 *   Google Analytics happens to be installed (no-op otherwise — no
 *   analytics ID is invented or required).
 */
export default function AffiliateCTA({
  href,
  label = "Check Price",
  platform = "",
  product = "",
}: {
  href?: string;
  label?: string;
  platform?: string;
  product?: string;
}) {
  if (!href || !href.trim()) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-line bg-sand/50 px-6 py-3 text-sm font-semibold text-muted"
      >
        Link coming soon
      </span>
    );
  }

  const onClick = () => {
    const w = window as unknown as {
      gtag?: (command: string, event: string, params: Record<string, string>) => void;
    };
    w.gtag?.("event", "affiliate_click", {
      platform: platform || "unknown",
      product: product || label,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      data-affiliate-platform={platform || undefined}
      data-affiliate-product={product || undefined}
      onClick={onClick}
      className="btn-shine inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage"
    >
      {label}
      <span className="card-arrow" aria-hidden>
        →
      </span>
    </a>
  );
}
