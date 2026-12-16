import { ArrowUpRight, Instagram } from "lucide-react";
import { SOCIAL } from "@/lib/site";

/**
 * Follow CTA shown where a newsletter signup used to sit.
 * There is no email list yet, so instead of collecting addresses we
 * invite readers to follow Bellezza Beauty on Pinterest and Instagram,
 * where new guides and product picks are shared.
 */
export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="follow-bellezza-heading"
      className={
        compact
          ? "border border-line bg-sand/50 px-6 py-8 text-center"
          : "border border-line bg-sand/70 px-6 py-10 text-center"
      }
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage">
        Stay Inspired
      </p>
      <h2
        id="follow-bellezza-heading"
        className="mt-2 font-display text-2xl md:text-3xl"
      >
        Follow Bellezza Beauty
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted">
        New guides, ingredient explainers, and thoughtful product picks — shared
        on Pinterest and Instagram. Follow along and make every choice count.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={SOCIAL.pinterest}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Bellezza Beauty on Pinterest (opens in a new tab)"
          className="btn-shine inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-sage"
        >
          <span className="font-display text-base font-bold leading-none" aria-hidden>
            P
          </span>
          Follow on Pinterest
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
        <a
          href={SOCIAL.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Bellezza Beauty on Instagram (opens in a new tab)"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-sage hover:text-sage"
        >
          <Instagram className="h-4 w-4" aria-hidden />
          Follow on Instagram
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
