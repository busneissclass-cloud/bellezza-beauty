"use client";

/**
 * Gold affiliate CTA button.
 * - No affiliate_link configured -> the same gold button, rendered as a
 *   disabled <button> (muted gold, not clickable). Never a fake link.
 * - Real link configured -> live anchor with sponsored/nofollow rel,
 *   opening in a new tab, with a gtag affiliate_click event if Google
 *   Analytics happens to be installed (no-op otherwise).
 */
export default function AffiliateCTA({
  href,
  label = "Check Price on Amazon",
  platform = "amazon",
  product = "",
  className = "",
}: {
  href?: string;
  label?: string;
  platform?: string;
  product?: string;
  className?: string;
}) {
  const base =
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold";

  if (!href || !href.trim()) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${label} (demo — affiliate link not added yet)`}
        title="Demo — affiliate link not added yet"
        className={`${base} cursor-not-allowed bg-accent/45 text-ink/60 ${className}`}
      >
        {label}
        <span className="rounded-full border border-ink/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">Demo</span>
      </button>
    );
  }

  const onClick = () => {
    const w = window as unknown as {
      gtag?: (command: string, event: string, params: Record<string, string>) => void;
    };
    w.gtag?.("event", "affiliate_click", {
      platform: platform || "amazon",
      product: product || label,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      data-affiliate-product={product || undefined}
      onClick={onClick}
      className={`${base} btn-shine bg-accent text-ink transition-colors hover:bg-accent-dark hover:text-white ${className}`}
    >
      <span className="relative z-[2]">{label}</span>
      <span className="card-arrow relative z-[2]" aria-hidden>
        →
      </span>
    </a>
  );
}
