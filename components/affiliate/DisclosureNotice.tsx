import Link from "next/link";

export default function DisclosureNotice() {
  return (
    <aside className="border border-line bg-sand/60 px-4 py-3 text-sm leading-relaxed text-muted">
      <strong className="text-ink">Affiliate disclosure:</strong> Some links on this page may be affiliate
      links. If you buy through them, Bellezza Beauty may earn a commission at no extra cost to you.
      We only recommend products we believe are genuinely useful, and our editorial opinions are never
      influenced by commissions. Read our full{" "}
      <Link href="/affiliate-disclosure" className="underline">Affiliate Disclosure</Link>.
    </aside>
  );
}
