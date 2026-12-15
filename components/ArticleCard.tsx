import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";

export default function ArticleCard({ article }: { article: Article }) {
  const cat = CATEGORIES.find((c) => c.slug === article.categorySlug);
  return (
    <article className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-card">
      <Link href={`/blog/${article.slug}`} className="block overflow-hidden" aria-label={article.title}>
        <Image src={article.image} alt={article.imageAlt} width={800} height={500} className="card-media aspect-[8/5] w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage">
          {cat ? <Link href={cat.href} className="hover:underline">{cat.name}</Link> : article.category}
        </p>
        <h3 className="mt-2 font-display text-xl leading-snug">
          <Link href={`/blog/${article.slug}`} className="link-underline transition-colors group-hover:text-accent-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
        <p className="mt-4 text-xs text-muted">
          {new Date(article.published).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · {article.readingTime} min read
        </p>
        <Link href={`/blog/${article.slug}`} className="mt-3 text-sm font-semibold text-ink transition-colors hover:text-accent-dark">
          Read More <span className="card-arrow" aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
