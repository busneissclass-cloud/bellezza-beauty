import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES } from "@/lib/site";
import CategoryHub from "@/components/CategoryHub";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Beauty Tools: Gua Sha, Hair Dryer Brush, Makeup Brushes & More | Bellezza Beauty",
  description: "Shop honest beauty tool picks \u2014 gua sha facial tool, silicone cleansing brush, hair dryer brush, detangling brush, makeup brush set, silk pillowcase, and scalp massager.",
  path: "/beauty-tools",
  image: "/images/category-beauty-tools.svg",
});

const INTRO = "The right beauty tools make every routine easier. A gua sha stone turns evening skincare into a calming facial massage, a silicone cleansing brush helps your cleanser reach every part of your face, and a hair dryer brush delivers a bouncy blowout without juggling a dryer and a round brush at the same time. Add a gentle detangling brush for wet hair, a makeup brush set that covers the basics, and a silk pillowcase for less friction overnight, and your existing products start working harder.\n\nBelow are the tools readers search for most, chosen for being genuinely useful rather than gimmicky. Each product page explains how to use the tool properly \u2014 how much pressure with a gua sha, why heat protectant still matters with a dryer brush, how often to wash makeup brushes \u2014 because technique is what separates a tool that gathers dust from one you reach for daily. Browse by type, read the related guides, and upgrade the steps of your routine that need it most.";

export default function Page() {
  const category = CATEGORIES.find((c) => c.slug === "beauty-tools")!;
  const articles = getArticlesByCategory("beauty-tools");
  return <CategoryHub category={category} articles={articles} intro={INTRO} />;
}
