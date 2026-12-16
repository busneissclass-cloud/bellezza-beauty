export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string; id: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface Faq { q: string; a: string }
export interface ExternalRef { label: string; url: string }

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  category: string;
  categorySlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  searchIntent: string;
  keywordNote: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  published: string;
  updated: string;
  readingTime: number;
  faqs: Faq[];
  related: string[];
  externalRefs: ExternalRef[];
  blocks: Block[];
}

import { skincareArticles } from "./articles-skincare";
import { hairArticles } from "./articles-hair";
import { fragrancePersonalArticles } from "./articles-fragrance-personal";
import { newArticles } from "./articles-new";

export const allArticles: Article[] = [
  ...skincareArticles,
  ...hairArticles,
  ...fragrancePersonalArticles,
  ...newArticles,
];

export function getArticle(slug: string): Article | undefined {
  return allArticles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return allArticles.filter((a) => a.categorySlug === categorySlug);
}

export function getRelated(article: Article): Article[] {
  return article.related
    .map((slug) => getArticle(slug))
    .filter((a): a is Article => Boolean(a));
}

export function searchArticles(query: string): Article[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allArticles.filter((a) =>
    [a.title, a.excerpt, a.category, a.primaryKeyword, ...a.secondaryKeywords, ...a.longTailKeywords]
      .join(" ").toLowerCase().includes(q),
  );
}

export function tableOfContents(article: Article): { id: string; text: string; level: 2 | 3 }[] {
  return article.blocks
    .filter((b): b is { type: "h2"; text: string; id: string } | { type: "h3"; text: string; id: string } =>
      b.type === "h2" || b.type === "h3")
    .map((b) => ({ id: b.id, text: b.text, level: b.type === "h2" ? 2 : 3 }));
}

export function wordCount(article: Article): number {
  return article.blocks.reduce((n, b) => {
    if (b.type === "p" || b.type === "h2" || b.type === "h3" || b.type === "callout") return n + b.text.split(/\s+/).length;
    if (b.type === "ul" || b.type === "ol") return n + b.items.join(" ").split(/\s+/).length;
    return n;
  }, 0);
}
