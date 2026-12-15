import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import type { Category } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";

export default function CategoryHub({ category, articles, intro, children }: {
  category: Category;
  articles: Article[];
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: category.name }]} />
      <header className="relative mt-6 grid gap-8 md:grid-cols-2 md:items-center">
        <span aria-hidden className="orb animate-float-slow -left-16 -top-10 h-48 w-48 bg-sand/70 blur-3xl" />
        <div className="relative">
          <h1 className="animate-fade-up font-display text-4xl md:text-5xl">{category.name}</h1>
          <p className="animate-fade-up mt-4 leading-relaxed text-muted" style={{ animationDelay: "120ms" }}>{intro}</p>
          <p className="animate-fade-up mt-3 text-sm text-muted" style={{ animationDelay: "220ms" }}>{articles.length} article{articles.length === 1 ? "" : "s"} in this category.</p>
        </div>
        <div className="animate-fade-up relative" style={{ animationDelay: "160ms" }}>
          <span aria-hidden className="orb animate-float-slow -right-8 -top-8 h-36 w-36 bg-accent/30 blur-2xl" />
          <Image src={category.image} alt={category.imageAlt} width={800} height={500} className="animate-float relative aspect-[8/5] w-full rounded-2xl object-cover shadow-xl shadow-ink/10" />
        </div>
      </header>
      {children}
      <section aria-label={`${category.name} articles`} className="mt-10">
        <h2 className="font-display text-2xl">Articles in {category.name}</h2>
        {articles.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 110} className="flex">
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-muted">More articles in this category are being prepared. Check back soon.</p>
        )}
      </section>
      <div className="mt-12"><NewsletterForm /></div>
    </div>
  );
}
