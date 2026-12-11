import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import type { Category } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import NewsletterForm from "@/components/NewsletterForm";

export default function CategoryHub({ category, articles, intro, children }: {
  category: Category;
  articles: Article[];
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: category.name }]} />
      <header className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">{category.name}</h1>
          <p className="mt-4 leading-relaxed text-muted">{intro}</p>
          <p className="mt-3 text-sm text-muted">{articles.length} article{articles.length === 1 ? "" : "s"} in this category.</p>
        </div>
        <Image src={category.image} alt={category.imageAlt} width={800} height={500} className="aspect-[8/5] w-full object-cover" />
      </header>
      {children}
      <section aria-label={`${category.name} articles`} className="mt-10">
        <h2 className="font-display text-2xl">Articles in {category.name}</h2>
        {articles.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        ) : (
          <p className="mt-4 text-muted">More articles in this category are being prepared. Check back soon.</p>
        )}
      </section>
      <div className="mt-12"><NewsletterForm /></div>
    </div>
  );
}
