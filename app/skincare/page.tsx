import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Skincare Products & Routines: Cleansers, Serums, Sunscreen | Bellezza Beauty",
  description: "Shop honest skincare picks \u2014 gentle cleansers, niacinamide and vitamin C serums, toner pads, snail mucin essence, and broad-spectrum sunscreen \u2014 with plain-language guidance for every skin type.",
  path: "/skincare",
  image: "/images/category-skincare.svg",
});

const INTRO = "Good skincare does not need ten steps. It needs the right basics, used consistently: a gentle cleanser that does not leave your face tight, a serum that targets your main concern, a moisturizer matched to your skin type, and broad-spectrum sunscreen every morning. Whether you are searching for the best cleanser for dry skin, a niacinamide serum for uneven tone, toner pads for smoother texture, or a snail mucin essence for deep hydration, start with one change at a time so you can see what actually helps.\n\nOur skincare picks below cover the products readers ask about most \u2014 fragrance-free cleansers for sensitive skin, vitamin C for brighter-looking skin, SPF 60 sunscreen you will actually wear, and ceramide moisturizers for a comfortable skin barrier. Every product page explains who it suits, how to use it, and honest answers to common questions, with no exaggerated claims. Pair the picks with our skincare guides to build a simple morning and evening routine that fits your skin, your schedule, and your budget \u2014 then stick with it for several weeks, because healthy-looking skin is built on consistency, not constant product swapping.";

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "skincare")!;
  const articles = getArticlesByCategory("skincare");
  return <CategoryHub category={category} articles={articles} intro={INTRO} />;
}
