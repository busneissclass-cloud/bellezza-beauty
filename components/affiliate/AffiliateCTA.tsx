// Affiliate CTA button. Renders NOTHING clickable when no URL is configured.
export default function AffiliateCTA({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return <p className="text-sm text-muted">Retailer link coming soon — no affiliate link is configured for this product yet.</p>;
  }
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener" className="inline-block bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage">
      {label}
    </a>
  );
}
