import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Body Care & Fragrance: Body Lotion, Body Wash, Perfume Mist | Bellezza Beauty",
  description: "Shop honest body care and fragrance picks \u2014 body lotion for dry skin, sulfate-free body wash, sugar scrub, hand cream, body mist, and everyday eau de parfum.",
  path: "/body-care",
  image: "/images/category-body-care.svg",
});

const INTRO = "Body care is where small daily habits pay off most. A gentle body wash that does not strip your skin, a body lotion applied while skin is still damp, a sugar scrub twice a week for smoother legs and elbows, and a hand cream kept where you will actually use it \u2014 that simple routine keeps skin feeling comfortable through every season. Add a body mist or a soft eau de parfum, and everyday care starts to feel like a small ritual instead of a chore.\n\nOur body care picks bring together the products readers look for most: fragrance-free cream for very dry skin, scented body cream and perfume mist for those who love warm vanilla notes, and an approachable everyday fragrance. Fragrance and personal care now live together here, so everything below the neck is in one place. Every product page covers who it suits, how to use it, and honest answers about scent strength, layering, and how long fragrance lasts \u2014 so you can choose with confidence.";

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "body-care")!;
  const articles = getArticlesByCategory("body-care");
  return <CategoryHub category={category} articles={articles} intro={INTRO} />;
}
