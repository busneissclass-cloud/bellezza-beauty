import Link from "next/link";
import type { Article, Block } from "@/lib/articles";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case "p":
      return <p key={key} className="leading-relaxed text-ink/90">{block.text}</p>;
    case "h2":
      return <h2 key={key} id={block.id} className="scroll-mt-24 font-display text-2xl md:text-3xl">{block.text}</h2>;
    case "h3":
      return <h3 key={key} id={block.id} className="scroll-mt-24 font-display text-xl md:text-2xl">{block.text}</h3>;
    case "ul":
      return (
        <ul key={key} className="list-disc space-y-2 pl-6 leading-relaxed text-ink/90">
          {block.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className="list-decimal space-y-2 pl-6 leading-relaxed text-ink/90">
          {block.items.map((i) => <li key={i}>{i}</li>)}
        </ol>
      );
    case "callout":
      return (
        <aside key={key} className="border-l-4 border-sage bg-sand/60 px-5 py-4">
          <p className="font-semibold">{block.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{block.text}</p>
        </aside>
      );
  }
}

export default function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="space-y-5">
      {article.blocks.map(renderBlock)}
      <DisclosureNotice />
      {article.externalRefs.length > 0 && (
        <section aria-label="Sources and further reading" className="border-t border-line pt-6">
          <h2 className="font-display text-xl">Sources &amp; Further Reading</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-sm">
            {article.externalRefs.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sage underline hover:text-ink">{r.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">
            External links are provided for further reading. Bellezza Beauty is not responsible for the content of external websites.
          </p>
        </section>
      )}
      <p className="text-xs text-muted">
        This article is educational guidance based on widely accepted dermatology and beauty-care sources. It is not medical advice. If you have a skin, scalp, or health concern, consult a qualified professional.
      </p>
      <p className="text-sm">
        <Link href="/blog" className="font-semibold underline hover:text-accent-dark">← Back to all articles</Link>
      </p>
    </div>
  );
}
