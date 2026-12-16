import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pin } from "lucide-react";
import { allArticles, getArticle, getRelated, tableOfContents } from "@/lib/articles";
import { productsByCategory } from "@/lib/products";
import { AUTHOR, CATEGORIES, SITE_NAME, canonical } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleBody from "@/components/ArticleBody";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";
import NewsletterForm from "@/components/NewsletterForm";
import DisclosureNotice from "@/components/affiliate/DisclosureNotice";
import ProductCard from "@/components/affiliate/ProductCard";

export function generateStaticParams() {
  return allArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  const url = canonical(`/blog/${article.slug}`);
  return {
    title: { absolute: article.seoTitle },
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords, ...article.longTailKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      title: article.seoTitle,
      description: article.metaDescription,
      url,
      publishedTime: article.published,
      modifiedTime: article.updated,
      authors: [AUTHOR.name],
      section: article.category,
      images: [{ url: canonical(article.image), width: 800, height: 500, alt: article.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: article.seoTitle, description: article.metaDescription, images: [canonical(article.image)] },
    other: { "pinterest-rich-pin": "true" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const cat = CATEGORIES.find((c) => c.slug === article.categorySlug);
  const categoryHref = cat?.href ?? `/${article.categorySlug}`;
  const categoryName = cat?.name ?? article.category;
  const toc = tableOfContents(article);
  const related = getRelated(article);
  const products = productsByCategory(article.categorySlug).slice(0, 4);
  const articleUrl = canonical(`/blog/${article.slug}`);
  const pinUrl =
    "https://www.pinterest.com/pin/create/button/" +
    `?url=${encodeURIComponent(articleUrl)}` +
    `&media=${encodeURIComponent(canonical(article.image))}` +
    `&description=${encodeURIComponent(`${article.title} — ${article.excerpt}`)}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: canonical(article.image),
    author: { "@type": "Organization", name: AUTHOR.name, url: canonical("/about") },
    publisher: { "@type": "Organization", name: SITE_NAME, url: canonical("/") },
    datePublished: article.published,
    dateModified: article.updated,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    articleSection: article.category,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
    inLanguage: "en-US",
  };
  const faqLd = article.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={faqLd ? [articleLd, faqLd] : articleLd} />
      <Breadcrumbs items={[
        { label: "Blog", href: "/blog" },
        { label: categoryName, href: categoryHref },
        { label: article.title },
      ]} />
      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage">
          <Link href={categoryHref} className="hover:underline">{categoryName}</Link>
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{article.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-line py-3 text-sm text-muted">
          <span>By <strong className="text-ink">{AUTHOR.name}</strong>, {AUTHOR.role}</span>
          <span>Published {new Date(article.published).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
          <span>Updated {new Date(article.updated).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
          <span>{article.readingTime} min read</span>
        </div>
      </header>
      <figure className="relative mt-6">
        <Image src={article.image} alt={article.imageAlt} width={800} height={500} priority className="aspect-[8/5] w-full object-cover" />
        <a
          href={pinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Save "${article.title}" to Pinterest`}
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-sage"
        >
          <Pin className="h-4 w-4" aria-hidden /> Save
        </a>
      </figure>
      {toc.length > 0 && (
        <nav aria-label="Table of contents" className="mt-8 border border-line bg-card p-5">
          <h2 className="font-display text-lg">In this article</h2>
          <ol className="mt-3 space-y-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id} className={t.level === 3 ? "pl-5" : ""}>
                <a href={`#${t.id}`} className="text-sage underline hover:text-ink">{t.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="mt-8"><ArticleBody article={article} /></div>
      {products.length > 0 && (
        <section aria-labelledby="shop-the-routine-heading" className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">Bellezza Beauty Picks</p>
          <h2 id="shop-the-routine-heading" className="mt-2 font-display text-3xl">Shop the Routine</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {categoryName} products our editors have researched for this routine. Open a product to see who it suits, how to use it, and what to check before you buy.
          </p>
          <div className="mt-5"><DisclosureNotice /></div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href={categoryHref} className="font-semibold underline hover:text-accent-dark">See all {categoryName} products and guides →</Link>
          </p>
        </section>
      )}
      {article.faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="mt-10 border-t border-line pt-8">
          <h2 id="faq-heading" className="font-display text-2xl">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-5">
            {article.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-display text-lg">{f.q}</h3>
                <p className="mt-1 leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <footer className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-2xl">About the Author</h2>
        <p className="mt-2 text-sm font-semibold">{AUTHOR.name} · {AUTHOR.role}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{AUTHOR.bio}</p>
        {related.length > 0 && (
          <>
            <h2 className="mt-10 font-display text-2xl">Related Articles</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {related.map((r) => <ArticleCard key={r.slug} article={r} />)}
            </div>
          </>
        )}
      </footer>
      <div className="mt-12"><NewsletterForm compact /></div>
    </article>
  );
}
