import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import {
  SUBCATEGORIES,
  productsByCategory,
  type Product,
  type ProductCategory,
} from "@/lib/products";
import type { Category } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryProductGrid from "@/components/CategoryProductGrid";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";

/**
 * Category landing page: hero + SEO intro, filterable product grid,
 * related blog guides, newsletter. Breadcrumbs emits the
 * BreadcrumbList JSON-LD for the page.
 */
export default function CategoryHub({
  category,
  articles,
  intro,
  products,
  children,
}: {
  category: Category;
  articles: Article[];
  /** 150–250 word intro; separate paragraphs with a blank line. */
  intro: string;
  /** Defaults to every product in the category. */
  products?: Product[];
  children?: React.ReactNode;
}) {
  const items = products ?? productsByCategory(category.slug);
  const subcategories = SUBCATEGORIES[category.slug as ProductCategory] ?? [];
  const paragraphs = intro.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: category.name }]} />
      <header className="relative mt-6 grid gap-8 md:grid-cols-2 md:items-center">
        <span aria-hidden className="orb animate-float-slow -left-16 -top-10 h-48 w-48 bg-sand/70 blur-3xl" />
        <div className="relative">
          <h1 className="animate-fade-up font-display text-4xl md:text-5xl">{category.name}</h1>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="animate-fade-up mt-4 leading-relaxed text-muted"
              style={{ animationDelay: `${120 + i * 100}ms` }}
            >
              {p}
            </p>
          ))}
        </div>
        <div className="animate-fade-up relative" style={{ animationDelay: "160ms" }}>
          <span aria-hidden className="orb animate-float-slow -right-8 -top-8 h-36 w-36 bg-accent/30 blur-2xl" />
          <Image
            src={category.image}
            alt={category.imageAlt}
            width={800}
            height={500}
            sizes="(min-width: 768px) 540px, 92vw"
            className="animate-float relative aspect-[8/5] w-full rounded-2xl object-cover shadow-xl shadow-ink/10"
          />
        </div>
      </header>

      {children}

      {items.length > 0 && (
        <section aria-labelledby="category-products-heading" className="mt-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">
              Bellezza Beauty Picks
            </p>
            <h2 id="category-products-heading" className="mt-2 font-display text-3xl">
              {category.name} Products We Recommend
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">
              Honest picks with plain-language guidance on who each product suits and how to use
              it. Prices and availability are always confirmed on the retailer&apos;s own page.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
              <strong className="text-ink">Affiliate disclosure:</strong> Some links on this page
              may be affiliate links. If you buy through them, Bellezza Beauty may earn a
              commission at no extra cost to you.{" "}
              <Link href="/affiliate-disclosure" className="underline">
                Read our full disclosure
              </Link>
              .
            </p>
          </Reveal>
          <div className="mt-8">
            <CategoryProductGrid products={items} subcategories={subcategories} />
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section aria-labelledby="category-guides-heading" className="mt-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">Guides</p>
            <h2 id="category-guides-heading" className="mt-2 font-display text-3xl">
              Related {category.name} Guides
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 110} className="flex">
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <div className="mt-14">
        <NewsletterForm />
      </div>
    </div>
  );
}
