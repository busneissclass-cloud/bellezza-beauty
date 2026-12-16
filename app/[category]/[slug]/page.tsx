import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import {
  PRODUCTS,
  getProduct,
  productPath,
  relatedProducts,
} from "@/lib/products";
import { CATEGORIES } from "@/lib/site";
import { pageMeta } from "@/lib/metadata";
import AffiliateCTA from "@/components/affiliate/AffiliateCTA";
import ProductCard, {
  FavouriteButton,
  PinterestSaveButton,
} from "@/components/affiliate/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  return pageMeta({
    title: `${product.brand} ${product.name} — Honest Guide | Bellezza Beauty`,
    description: `${product.benefit} Who it suits, how to use it, and honest answers about the ${product.brand} ${product.name}.`,
    path: productPath(product),
    image: product.image,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const product = getProduct(categorySlug, slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.slug === product.category);
  const related = relatedProducts(product, 3);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* Breadcrumbs emits the BreadcrumbList JSON-LD. */}
      <Breadcrumbs
        items={[
          ...(category ? [{ label: category.name, href: category.href }] : []),
          { label: `${product.brand} ${product.name}` },
        ]}
      />
      <JsonLd data={faqLd} />

      <div className="relative mt-6 grid gap-10 md:grid-cols-2 md:items-start">
        <span aria-hidden className="orb animate-float-slow -left-16 -top-10 h-48 w-48 bg-sand/70 blur-3xl" />
        <div className="animate-fade-up relative">
          <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-ink/10">
            <Image
              src={product.image}
              alt={product.image_alt}
              width={800}
              height={600}
              sizes="(min-width: 768px) 540px, 92vw"
              priority
              className="aspect-[4/3] w-full object-cover"
            />
            <FavouriteButton product={product} className="absolute right-3 top-3" />
            <PinterestSaveButton product={product} className="absolute bottom-3 left-3" />
          </div>
          <p className="mt-3 text-xs text-muted">
            Editorial artwork by Bellezza Beauty. See the retailer page for product photos.
          </p>
        </div>

        <div className="relative">
          <div className="animate-fade-up flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={category.href}
                className="rounded-full bg-sand/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink hover:bg-sand"
              >
                {category.name}
              </Link>
            )}
            <span className="text-[11px] font-semibold uppercase tracking-wider text-sage">
              {product.subcategory}
            </span>
          </div>
          <p
            className="animate-fade-up mt-4 text-sm font-semibold uppercase tracking-wider text-muted"
            style={{ animationDelay: "80ms" }}
          >
            {product.brand}
          </p>
          <h1
            className="animate-fade-up mt-1 font-display text-4xl leading-tight md:text-5xl"
            style={{ animationDelay: "140ms" }}
          >
            {product.name}
          </h1>
          <p
            className="animate-fade-up mt-4 text-lg leading-relaxed text-muted"
            style={{ animationDelay: "200ms" }}
          >
            {product.benefit}
          </p>

          <div className="animate-fade-up mt-7" style={{ animationDelay: "260ms" }}>
            <AffiliateCTA
              href={product.affiliate_link}
              product={`${product.brand} ${product.name}`}
              className="w-full sm:w-auto sm:min-w-[280px]"
            />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              <strong className="text-ink">Affiliate disclosure:</strong> Some links on this page
              may be affiliate links. If you buy through them, Bellezza Beauty may earn a
              commission at no extra cost to you.{" "}
              <Link href="/affiliate-disclosure" className="underline">
                Read our full disclosure
              </Link>
              .
            </p>
          </div>

          <div
            className="animate-fade-up mt-8 rounded-2xl border border-line bg-card p-6"
            style={{ animationDelay: "320ms" }}
          >
            <h2 className="font-display text-xl">Who It&apos;s For</h2>
            <p className="mt-2 leading-relaxed text-muted">{product.who_its_for}</p>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Reveal className="flex">
          <section
            aria-labelledby="product-benefits-heading"
            className="card-lift w-full rounded-2xl border border-line bg-card p-6"
          >
            <h2 id="product-benefits-heading" className="font-display text-2xl">
              Why We Recommend It
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-muted">
              {product.benefits.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal delay={110} className="flex">
          <section
            aria-labelledby="product-how-heading"
            className="card-lift w-full rounded-2xl border border-line bg-card p-6"
          >
            <h2 id="product-how-heading" className="font-display text-2xl">
              How to Use It
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{product.how_to_use}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Always follow the directions on the product label, and patch test new products if
              your skin is sensitive. Results vary from person to person.
            </p>
          </section>
        </Reveal>
      </div>

      <section aria-labelledby="product-faq-heading" className="mt-14 max-w-3xl">
        <Reveal>
          <h2 id="product-faq-heading" className="font-display text-3xl">
            Common Questions
          </h2>
        </Reveal>
        <div className="mt-6 space-y-3">
          {product.faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-card px-6 py-4 open:shadow-sm"
            >
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-display text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-accent-dark transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="pb-2 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-products-heading" className="mt-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">
              Keep Exploring
            </p>
            <h2 id="related-products-heading" className="mt-2 font-display text-3xl">
              Related {category?.name ?? ""} Products
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90} className="flex">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
