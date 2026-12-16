import Link from "next/link";

export default function DisclosureNotice() {
  return (
    <aside
      aria-label="Affiliate disclosure"
      className="border border-line border-l-4 border-l-accent bg-sand/60 px-5 py-4 text-sm leading-relaxed text-ink/85"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sage">
        Affiliate Disclosure
      </p>
      <p className="mt-1.5">
        As an Amazon Associate I earn from qualifying purchases. Some links on
        this page may be affiliate links — if you buy through them, Bellezza
        Beauty may earn a commission at no extra cost to you. Our editorial
        opinions are never influenced by commissions. Read our full{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-semibold text-ink underline decoration-accent-dark underline-offset-4 transition-colors hover:text-sage"
        >
          Affiliate Disclosure
        </Link>
        .
      </p>
    </aside>
  );
}
