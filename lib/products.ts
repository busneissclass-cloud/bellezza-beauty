/**
 * Bellezza Beauty — product catalogue (SINGLE SOURCE OF TRUTH)
 * =============================================================
 * Every product the site features lives in PRODUCTS below.
 * Full plain-language instructions: AFFILIATE_SETUP.md (project root).
 *
 * TO MAKE A "Check Price on Amazon" BUTTON LIVE:
 *   Paste the owner's own affiliate short link into that product's
 *   `affiliate_link` field. While it is "" the button renders disabled
 *   (muted gold, not clickable) — never a fake or invented link.
 *
 * NEVER invent an affiliate URL, tracking tag, price, or review claim.
 * Only paste links copied from the owner's approved account.
 * Product images are local editorial artwork in public/images/products/
 * (abstract, no brand logos) — never retailer product photos.
 */

export type ProductCategory =
  | "skincare"
  | "hair-care"
  | "body-care"
  | "beauty-tools"
  | "lip-care-makeup";

export interface ProductFaq {
  q: string;
  a: string;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  image: string;
  image_alt: string;
  /** One honest benefit line. No prices or medical claims. */
  benefit: string;
  /** Owner's own affiliate short link. "" = button stays disabled. */
  affiliate_link: string;
  benefits: string[];
  how_to_use: string;
  who_its_for: string;
  faqs: ProductFaq[];
}

/** Subcategories per category — every product uses one of these. */
export const SUBCATEGORIES: Record<ProductCategory, string[]> = {
  "skincare": ["Cleansers", "Serums", "Toner Pads", "Sunscreens", "Snail Mucin", "Moisturizers"],
  "hair-care": ["Shampoo", "Conditioner", "Hair Oil", "Hair Serum", "Heat Protectant", "Leave-In Treatments"],
  "body-care": ["Body Lotion", "Body Wash", "Body Scrub", "Hand Cream", "Body Mist", "Fragrance"],
  "beauty-tools": ["Facial Tools", "Hair Tools", "Makeup Brushes", "Sleep & Silk", "Scalp Care"],
  "lip-care-makeup": ["Lip Masks", "Lip Balms", "Lip Oils", "Mascara", "Blush", "Setting Spray"],
};

export const PRODUCTS: Product[] = [
  {
    slug: "cerave-hydrating-facial-cleanser",
    name: "Hydrating Facial Cleanser",
    brand: "CeraVe",
    category: "skincare",
    subcategory: "Cleansers",
    image: "/images/products/cerave-hydrating-facial-cleanser.svg",
    image_alt: "Abstract editorial artwork for CeraVe Hydrating Facial Cleanser, a gentle hydrating face cleanser for dry skin",
    benefit: "A gentle, non-foaming daily cleanser that removes the day without leaving skin feeling tight.",
    affiliate_link: "",
    benefits: [
      "Cleanses without a stripped, squeaky finish",
      "Formulated with ceramides and hyaluronic acid",
      "Fragrance-free and suitable for everyday use",
      "Works as a morning cleanse or second evening cleanse",
    ],
    how_to_use: "Massage onto damp skin for about a minute, then rinse with lukewarm water. Use morning and evening, and follow with moisturizer while skin is still slightly damp.",
    who_its_for: "Normal to dry skin, and anyone whose current cleanser leaves their face feeling tight.",
    faqs: [
      { q: "Can I use it to remove makeup?", a: "It handles light makeup and sunscreen, but for heavier makeup use a cleansing balm or micellar water first, then follow with this cleanser." },
      { q: "Is it suitable for sensitive skin?", a: "It is fragrance-free and designed for gentle daily cleansing, which makes it a common starting point for sensitive skin. Patch test first if your skin reacts easily." },
    ],
  },
  {
    slug: "vanicream-gentle-facial-cleanser",
    name: "Gentle Facial Cleanser",
    brand: "Vanicream",
    category: "skincare",
    subcategory: "Cleansers",
    image: "/images/products/vanicream-gentle-facial-cleanser.svg",
    image_alt: "Abstract editorial artwork for Vanicream Gentle Facial Cleanser, a fragrance-free gentle cleanser for sensitive skin",
    benefit: "A simple, fragrance-free cleanser made for skin that reacts to almost everything.",
    affiliate_link: "",
    benefits: [
      "Free of common irritants such as fragrance and dyes",
      "Cleans effectively without a harsh foam",
      "A short, straightforward ingredient list",
      "Suitable for twice-daily use",
    ],
    how_to_use: "Apply to wet skin, massage gently, and rinse. Pat dry rather than rubbing, then apply moisturizer.",
    who_its_for: "Sensitive, reactive, or easily irritated skin that does better with fewer ingredients.",
    faqs: [
      { q: "Does it foam?", a: "It produces very little foam. That is normal for a gentle cleanser and does not mean it is not cleaning." },
      { q: "Can oily skin use it?", a: "Yes, though very oily skin may prefer a foaming gel cleanser in the evening and keep this one for mornings." },
    ],
  },
  {
    slug: "the-ordinary-niacinamide-10-zinc-1",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "skincare",
    subcategory: "Serums",
    image: "/images/products/the-ordinary-niacinamide-10-zinc-1.svg",
    image_alt: "Abstract editorial artwork for The Ordinary Niacinamide 10% + Zinc 1%, a niacinamide serum for uneven skin tone",
    benefit: "A straightforward niacinamide serum that helps skin look more even-toned and balanced.",
    affiliate_link: "",
    benefits: [
      "Niacinamide supports a more even-looking skin tone",
      "Zinc PCA helps skin look less shiny through the day",
      "Water-based texture layers easily under moisturizer",
      "A simple formula that fits most routines",
    ],
    how_to_use: "Apply a few drops to clean skin before moisturizer, morning or evening. Introduce it a few times a week at first and build up as your skin tolerates it.",
    who_its_for: "Combination and oily skin, and anyone focused on visible pores and uneven-looking tone.",
    faqs: [
      { q: "Can I use it with vitamin C?", a: "Many people prefer to use them at different times of day to keep routines simple — for example vitamin C in the morning and niacinamide in the evening." },
      { q: "How long before I notice a change?", a: "Skin usually needs several weeks of consistent use before tone and texture look different. Results vary from person to person." },
    ],
  },
  {
    slug: "truskin-vitamin-c-serum",
    name: "Vitamin C Serum",
    brand: "TruSkin",
    category: "skincare",
    subcategory: "Serums",
    image: "/images/products/truskin-vitamin-c-serum.svg",
    image_alt: "Abstract editorial artwork for TruSkin Vitamin C Serum, a vitamin c serum for brighter-looking skin",
    benefit: "A vitamin C serum with hyaluronic acid and vitamin E for brighter-looking skin.",
    affiliate_link: "",
    benefits: [
      "Vitamin C helps skin look brighter and more even",
      "Hyaluronic acid adds lightweight hydration",
      "Layers under moisturizer and sunscreen",
      "A dropper bottle keeps application simple",
    ],
    how_to_use: "Apply 3–5 drops to clean, dry skin in the morning, let it absorb, then follow with moisturizer and sunscreen. Start every other day if your skin is sensitive.",
    who_its_for: "Dull-looking skin and anyone building a simple morning routine around antioxidant support.",
    faqs: [
      { q: "Why use vitamin C in the morning?", a: "It pairs well with daytime sunscreen as part of a morning routine. It can also be used in the evening if that suits you better." },
      { q: "What if it tingles?", a: "A brief tingle can happen with active serums. If you get persistent redness or irritation, stop using it and simplify your routine." },
    ],
  },
  {
    slug: "medicube-zero-pore-pads",
    name: "Zero Pore Pads 2.0",
    brand: "medicube",
    category: "skincare",
    subcategory: "Toner Pads",
    image: "/images/products/medicube-zero-pore-pads.svg",
    image_alt: "Abstract editorial artwork for medicube Zero Pore Pads 2.0, a toner pads for smoother-looking skin texture",
    benefit: "Pre-soaked toner pads that gently smooth skin texture after cleansing.",
    affiliate_link: "",
    benefits: [
      "Dual-textured pads for gentle daily smoothing",
      "Helps skin feel refreshed after cleansing",
      "Pre-soaked, so there is no measuring or spilling",
      "A quick step for busy evenings",
    ],
    how_to_use: "After cleansing, swipe the embossed side over the face avoiding the eye area, then pat in the remaining essence with the smooth side. Start a few times a week.",
    who_its_for: "Combination and oily skin, and anyone who wants a simple texture-smoothing step.",
    faqs: [
      { q: "Can I use them every day?", a: "Many people build up to daily use, but start two or three times a week and watch how your skin responds, especially alongside other actives." },
      { q: "Do I rinse after using a pad?", a: "No. Pat the remaining liquid into the skin and continue with serum and moisturizer." },
    ],
  },
  {
    slug: "la-roche-posay-anthelios-melt-in-milk-spf-60",
    name: "Anthelios Melt-In Milk Sunscreen SPF 60",
    brand: "La Roche-Posay",
    category: "skincare",
    subcategory: "Sunscreens",
    image: "/images/products/la-roche-posay-anthelios-melt-in-milk-spf-60.svg",
    image_alt: "Abstract editorial artwork for La Roche-Posay Anthelios Melt-In Milk Sunscreen SPF 60, a broad spectrum spf 60 sunscreen for daily wear",
    benefit: "A broad-spectrum SPF 60 sunscreen with a milk texture that blends in without a heavy feel.",
    affiliate_link: "",
    benefits: [
      "Broad-spectrum SPF 60 protection for face and body",
      "Milk texture spreads easily and absorbs well",
      "Suitable for daily wear under makeup",
      "Water-resistant for everyday outdoor time",
    ],
    how_to_use: "Apply generously as the last step of your morning routine, about 15 minutes before sun exposure. Reapply every two hours outdoors and after swimming or sweating.",
    who_its_for: "Anyone who wants higher SPF protection in a texture they will actually wear every day.",
    faqs: [
      { q: "How much sunscreen should I apply to my face?", a: "A common guide is about two finger-lengths of product for the face and neck. Using too little reduces the protection you get." },
      { q: "Can I wear it under makeup?", a: "Yes. Let it set for a few minutes before applying makeup so the layers sit smoothly." },
    ],
  },
  {
    slug: "cosrx-advanced-snail-96-essence",
    name: "Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX",
    category: "skincare",
    subcategory: "Snail Mucin",
    image: "/images/products/cosrx-advanced-snail-96-essence.svg",
    image_alt: "Abstract editorial artwork for COSRX Advanced Snail 96 Mucin Power Essence, a snail mucin essence for hydrated, supple skin",
    benefit: "A lightweight snail mucin essence that leaves skin feeling hydrated and bouncy.",
    affiliate_link: "",
    benefits: [
      "Snail mucin filtrate for deep-feeling hydration",
      "Gel texture absorbs without stickiness once patted in",
      "Layers well between toner and moisturizer",
      "Helps skin look smoother and more supple",
    ],
    how_to_use: "After cleansing and toning, pat 1–2 pumps over damp skin, then seal with moisturizer. Use morning and evening.",
    who_its_for: "Dry or dehydrated skin, and anyone whose skin feels tight even after moisturizer.",
    faqs: [
      { q: "Does it feel slimy?", a: "It has a stretchy gel texture in the bottle but pats into skin quickly and does not stay sticky." },
      { q: "Where does essence go in a routine?", a: "After toner and before serum or moisturizer — think of it as a hydrating layer that helps the steps after it work better." },
    ],
  },
  {
    slug: "cerave-moisturizing-cream",
    name: "Moisturizing Cream",
    brand: "CeraVe",
    category: "skincare",
    subcategory: "Moisturizers",
    image: "/images/products/cerave-moisturizing-cream.svg",
    image_alt: "Abstract editorial artwork for CeraVe Moisturizing Cream, a ceramide moisturizing cream for dry skin",
    benefit: "A rich ceramide cream for face and body that comforts dry skin without feeling greasy.",
    affiliate_link: "",
    benefits: [
      "Ceramides and hyaluronic acid support the skin barrier",
      "Rich texture that still absorbs well",
      "Fragrance-free for face and body use",
      "A large tub that suits the whole household",
    ],
    how_to_use: "Apply to clean skin morning and evening. For very dry areas, apply over slightly damp skin to help lock in moisture.",
    who_its_for: "Dry to very dry skin, and anyone who wants one dependable cream for face and body.",
    faqs: [
      { q: "Is it too rich for the face?", a: "Dry skin usually loves it. Combination or oily skin may prefer it at night or on the body, and a lighter lotion on the face by day." },
      { q: "Can I use it on my body too?", a: "Yes, it is made for both face and body, which makes it practical after showers." },
    ],
  },
  {
    slug: "redken-acidic-bonding-concentrate-shampoo",
    name: "Acidic Bonding Concentrate Shampoo",
    brand: "Redken",
    category: "hair-care",
    subcategory: "Shampoo",
    image: "/images/products/redken-acidic-bonding-concentrate-shampoo.svg",
    image_alt: "Abstract editorial artwork for Redken Acidic Bonding Concentrate Shampoo, a sulfate-free shampoo for damaged-feeling hair",
    benefit: "A sulfate-free shampoo for hair that feels dry, brittle, or over-processed.",
    affiliate_link: "",
    benefits: [
      "Sulfate-free cleansing that respects color-treated hair",
      "Citric acid bonding care for stronger-feeling hair",
      "Rich lather without a stripped finish",
      "Pairs with the matching conditioner",
    ],
    how_to_use: "Massage into wet hair and scalp, lather, and rinse. Repeat if you use a lot of styling product, then follow with conditioner on the lengths.",
    who_its_for: "Dry, damaged-feeling, or color-treated hair that needs a gentler wash day.",
    faqs: [
      { q: "How often should I wash with it?", a: "Wash as often as your scalp needs — for most people that is every two to three days. Focus shampoo on the scalp and let the rinse clean the lengths." },
      { q: "Is it safe for color-treated hair?", a: "It is sulfate-free and made with color-treated hair in mind, which helps color look fresher for longer." },
    ],
  },
  {
    slug: "redken-acidic-bonding-concentrate-conditioner",
    name: "Acidic Bonding Concentrate Conditioner",
    brand: "Redken",
    category: "hair-care",
    subcategory: "Conditioner",
    image: "/images/products/redken-acidic-bonding-concentrate-conditioner.svg",
    image_alt: "Abstract editorial artwork for Redken Acidic Bonding Concentrate Conditioner, a conditioner for dry, color-treated hair",
    benefit: "A conditioning partner for dry, processed hair that needs softness without heaviness.",
    affiliate_link: "",
    benefits: [
      "Softens and detangles mid-lengths and ends",
      "Bonding care for hair that feels fragile",
      "Rinses clean without a coated feeling",
      "Designed to follow the matching shampoo",
    ],
    how_to_use: "After shampooing, apply from mid-lengths to ends, leave for a few minutes, and rinse with lukewarm water. Keep it off the scalp if your roots get oily quickly.",
    who_its_for: "Dry, brittle-feeling, or color-treated hair that tangles easily after washing.",
    faqs: [
      { q: "Should conditioner touch my scalp?", a: "Usually not. Concentrate it on the mid-lengths and ends, where hair is oldest and driest." },
      { q: "Can fine hair use it?", a: "Yes, in a small amount on the ends only. Fine hair often does better with less product than the bottle suggests." },
    ],
  },
  {
    slug: "moroccanoil-treatment",
    name: "Moroccanoil Treatment",
    brand: "Moroccanoil",
    category: "hair-care",
    subcategory: "Hair Oil",
    image: "/images/products/moroccanoil-treatment.svg",
    image_alt: "Abstract editorial artwork for Moroccanoil Moroccanoil Treatment, a argan hair oil for shine and frizz control",
    benefit: "The original argan oil treatment for shine, smoothness, and easier styling.",
    affiliate_link: "",
    benefits: [
      "Argan oil adds visible shine to dull hair",
      "Helps smooth the look of frizz and flyaways",
      "Speeds up blow-drying for many hair types",
      "A little goes a long way",
    ],
    how_to_use: "Work 1–2 pumps through damp hair from mid-lengths to ends before styling, or smooth a drop over dry hair to finish. Fine hair should start with half a pump.",
    who_its_for: "Medium to thick hair that looks dull or frizzy and wants shine without a greasy finish.",
    faqs: [
      { q: "Will it make my hair greasy?", a: "Only if you use too much. Start with a small amount on the ends and add more only if needed." },
      { q: "Can I use it on dry hair?", a: "Yes, a drop smoothed over dry ends tames flyaways and refreshes shine between washes." },
    ],
  },
  {
    slug: "john-frieda-frizz-ease-extra-strength-serum",
    name: "Frizz Ease Extra Strength Serum",
    brand: "John Frieda",
    category: "hair-care",
    subcategory: "Hair Serum",
    image: "/images/products/john-frieda-frizz-ease-extra-strength-serum.svg",
    image_alt: "Abstract editorial artwork for John Frieda Frizz Ease Extra Strength Serum, a anti-frizz hair serum for coarse hair",
    benefit: "A smoothing serum that helps coarse, frizz-prone hair look sleeker for longer.",
    affiliate_link: "",
    benefits: [
      "Coats strands for a smoother, shinier finish",
      "Made for thick, coarse, frizz-prone hair",
      "Helps hair resist humidity through the day",
      "Works before blow-drying or air-drying",
    ],
    how_to_use: "Dispense a small amount into palms, rub hands together, and smooth through soaking-wet hair before styling. Avoid the roots.",
    who_its_for: "Thick, coarse, or curly hair that frizzes at the first sign of humidity.",
    faqs: [
      { q: "How is serum different from hair oil?", a: "Serums mainly coat the strand for smoothness and shine, while oils can also condition. Many people use one or the other, not both." },
      { q: "Can fine hair use the extra strength version?", a: "Fine hair usually does better with a lighter serum in a very small amount, as this one is made for coarse hair." },
    ],
  },
  {
    slug: "color-wow-dream-coat",
    name: "Dream Coat Supernatural Spray",
    brand: "Color Wow",
    category: "hair-care",
    subcategory: "Heat Protectant",
    image: "/images/products/color-wow-dream-coat.svg",
    image_alt: "Abstract editorial artwork for Color Wow Dream Coat Supernatural Spray, a heat protectant spray for smooth blowouts",
    benefit: "A humidity-blocking spray that leaves blow-dried hair glossy and smooth.",
    affiliate_link: "",
    benefits: [
      "Heat-activated smoothing for a glassy finish",
      "Helps hair resist frizz in humidity",
      "Lightweight spray that does not feel sticky",
      "Effects last through several washes for many users",
    ],
    how_to_use: "Spray generously onto damp, towel-dried hair in sections, then blow-dry with tension to activate it. It needs heat to work, so do not air-dry with it.",
    who_its_for: "Frizz-prone hair that is regularly blow-dried and wants a sleeker finish.",
    faqs: [
      { q: "Does it work without a blow-dryer?", a: "No — the smoothing effect is heat-activated, so blow-drying with tension is part of how it works." },
      { q: "How often do I reapply?", a: "Many people reapply every three to four washes rather than every wash. Results vary by hair type." },
    ],
  },
  {
    slug: "chi-44-iron-guard",
    name: "44 Iron Guard Thermal Protection Spray",
    brand: "CHI",
    category: "hair-care",
    subcategory: "Heat Protectant",
    image: "/images/products/chi-44-iron-guard.svg",
    image_alt: "Abstract editorial artwork for CHI 44 Iron Guard Thermal Protection Spray, a thermal heat protectant spray for flat irons",
    benefit: "A classic heat protectant spray for flat irons, curling irons, and blow-dryers.",
    affiliate_link: "",
    benefits: [
      "Helps shield hair from styling-tool heat",
      "Lightweight mist that does not weigh hair down",
      "Adds a touch of shine to finished styles",
      "Suitable for use before any hot tool",
    ],
    how_to_use: "Mist evenly over dry or damp hair before using hot tools, keeping the spray moving so no section gets soaked. Style as usual.",
    who_its_for: "Anyone who uses a flat iron or curling iron regularly and wants a simple protection step.",
    faqs: [
      { q: "Do I apply it to wet or dry hair?", a: "Either works. Many people mist it on dry hair right before flat ironing, section by section." },
      { q: "Does heat protectant make heat styling damage-free?", a: "No product makes heat styling completely damage-free. It helps reduce stress on the hair, and lower tool temperatures help too." },
    ],
  },
  {
    slug: "olaplex-no-3-hair-perfector",
    name: "No. 3 Hair Perfector",
    brand: "Olaplex",
    category: "hair-care",
    subcategory: "Leave-In Treatments",
    image: "/images/products/olaplex-no-3-hair-perfector.svg",
    image_alt: "Abstract editorial artwork for Olaplex No. 3 Hair Perfector, a bond-building hair treatment for damaged hair",
    benefit: "A pre-shampoo treatment for hair that feels weakened by color, heat, or styling.",
    affiliate_link: "",
    benefits: [
      "Bond-building care for stronger-feeling hair",
      "Used before shampooing, so it fits wash day",
      "Helps hair look smoother and shinier over time",
      "Suitable for all hair types",
    ],
    how_to_use: "Apply to damp, towel-dried hair before shampooing, leave for at least 10 minutes, then shampoo and condition as usual. Use once a week or as needed.",
    who_its_for: "Color-treated, heat-styled, or fragile-feeling hair that needs regular strengthening care.",
    faqs: [
      { q: "Is No. 3 a conditioner?", a: "No. It is a treatment you rinse out and follow with shampoo and conditioner — it does not replace either step." },
      { q: "How often should I use it?", a: "Once a week suits most people. Very compromised hair may use it more often at first." },
    ],
  },
  {
    slug: "k18-leave-in-molecular-repair-hair-mask",
    name: "Leave-In Molecular Repair Hair Mask",
    brand: "K18",
    category: "hair-care",
    subcategory: "Leave-In Treatments",
    image: "/images/products/k18-leave-in-molecular-repair-hair-mask.svg",
    image_alt: "Abstract editorial artwork for K18 Leave-In Molecular Repair Hair Mask, a leave-in hair mask for bleached, damaged hair",
    benefit: "A leave-in mask for hair that feels damaged by bleach, color, or heat.",
    affiliate_link: "",
    benefits: [
      "Leave-in format — no rinsing, no extra shower time",
      "A small amount covers the whole head",
      "Hair feels softer and smoother after styling",
      "Designed for chemically treated hair",
    ],
    how_to_use: "Shampoo, skip conditioner, towel-dry well, then work 1–3 pumps through hair and wait four minutes before styling. Do not rinse.",
    who_its_for: "Bleached, colored, or heat-damaged hair that feels rough or stretchy when wet.",
    faqs: [
      { q: "Why skip conditioner before it?", a: "Conditioner can coat the hair and get in the way of the mask. Use conditioner on other wash days instead." },
      { q: "How much should I use?", a: "Less than you expect — start with one pump for fine or short hair and add more only if needed." },
    ],
  },
  {
    slug: "sol-de-janeiro-brazilian-bum-bum-cream",
    name: "Brazilian Bum Bum Cream",
    brand: "Sol de Janeiro",
    category: "body-care",
    subcategory: "Body Lotion",
    image: "/images/products/sol-de-janeiro-brazilian-bum-bum-cream.svg",
    image_alt: "Abstract editorial artwork for Sol de Janeiro Brazilian Bum Bum Cream, a scented body cream for soft, smooth skin",
    benefit: "A fast-absorbing body cream with the warm, sweet scent the brand is known for.",
    affiliate_link: "",
    benefits: [
      "Rich texture that absorbs without a sticky finish",
      "Warm pistachio and salted caramel scent",
      "Leaves skin feeling soft and smooth",
      "A little spreads a long way",
    ],
    how_to_use: "Massage into skin after showering, focusing on dry areas like elbows, knees, and legs. Apply while skin is slightly damp for extra comfort.",
    who_its_for: "Anyone who wants body care that feels like a treat and smells warm and sweet.",
    faqs: [
      { q: "Is the scent strong?", a: "It is noticeable and long-lasting for a body cream. If you prefer fragrance-free care, choose a different lotion." },
      { q: "Can I use it on my face?", a: "It is made for the body. Keep it below the neck and use a facial moisturizer on your face." },
    ],
  },
  {
    slug: "eucerin-advanced-repair-cream",
    name: "Advanced Repair Cream",
    brand: "Eucerin",
    category: "body-care",
    subcategory: "Body Lotion",
    image: "/images/products/eucerin-advanced-repair-cream.svg",
    image_alt: "Abstract editorial artwork for Eucerin Advanced Repair Cream, a fragrance-free body cream for very dry skin",
    benefit: "A fragrance-free body cream for very dry, rough-feeling skin.",
    affiliate_link: "",
    benefits: [
      "Ceramide and urea formula for very dry skin",
      "Fragrance-free and suitable for daily use",
      "Rich cream texture for rough patches",
      "Helps skin feel smoother with consistent use",
    ],
    how_to_use: "Apply generously after bathing and whenever skin feels dry. Pay extra attention to shins, elbows, and hands.",
    who_its_for: "Very dry or rough-feeling body skin, especially in colder months.",
    faqs: [
      { q: "Is it greasy?", a: "It is rich, so give it a minute to absorb before dressing. Most people find the comfort worth it on very dry skin." },
      { q: "Can sensitive skin use it?", a: "It is fragrance-free, which suits many sensitive skin types. Patch test first if your skin is reactive." },
    ],
  },
  {
    slug: "native-body-wash-coconut-vanilla",
    name: "Body Wash — Coconut & Vanilla",
    brand: "Native",
    category: "body-care",
    subcategory: "Body Wash",
    image: "/images/products/native-body-wash-coconut-vanilla.svg",
    image_alt: "Abstract editorial artwork for Native Body Wash — Coconut & Vanilla, a sulfate-free scented body wash",
    benefit: "A sulfate-free body wash with a soft coconut and vanilla scent.",
    affiliate_link: "",
    benefits: [
      "Sulfate-free, gentle daily cleansing",
      "Warm coconut and vanilla fragrance",
      "Lathers well without leaving skin tight",
      "A simple formula for everyday showers",
    ],
    how_to_use: "Lather over wet skin with hands or a washcloth, then rinse. Follow with body lotion while skin is damp.",
    who_its_for: "Anyone who wants a pleasantly scented, gentle everyday body wash.",
    faqs: [
      { q: "Is it suitable for sensitive skin?", a: "It is sulfate-free but scented. If fragrance bothers your skin, a fragrance-free wash is the safer choice." },
      { q: "Does it dry out skin?", a: "Most people find it comfortable for daily use, especially followed by lotion after showering." },
    ],
  },
  {
    slug: "tree-hut-shea-sugar-scrub-moroccan-rose",
    name: "Shea Sugar Scrub — Moroccan Rose",
    brand: "Tree Hut",
    category: "body-care",
    subcategory: "Body Scrub",
    image: "/images/products/tree-hut-shea-sugar-scrub-moroccan-rose.svg",
    image_alt: "Abstract editorial artwork for Tree Hut Shea Sugar Scrub — Moroccan Rose, a sugar body scrub for smooth skin",
    benefit: "A sugar body scrub that smooths rough skin and leaves a soft rose scent.",
    affiliate_link: "",
    benefits: [
      "Sugar exfoliation for smoother-feeling skin",
      "Shea butter leaves skin feeling soft after rinsing",
      "Soft Moroccan rose fragrance",
      "Great before shaving or self-tanner",
    ],
    how_to_use: "Massage onto damp skin in circular motions, then rinse. Use two to three times a week, and moisturize afterwards.",
    who_its_for: "Rough elbows, knees, and legs, and anyone prepping skin before shaving.",
    faqs: [
      { q: "How often should I exfoliate my body?", a: "Two to three times a week is plenty for most people. Daily scrubbing can leave skin irritated." },
      { q: "Can I use it on my face?", a: "No — body scrubs are too coarse for facial skin. Use a product made for the face instead." },
    ],
  },
  {
    slug: "loccitane-shea-butter-hand-cream",
    name: "Shea Butter Hand Cream",
    brand: "L'Occitane",
    category: "body-care",
    subcategory: "Hand Cream",
    image: "/images/products/loccitane-shea-butter-hand-cream.svg",
    image_alt: "Abstract editorial artwork for L'Occitane Shea Butter Hand Cream, a shea butter hand cream for dry hands",
    benefit: "A rich shea butter hand cream that comforts dry hands without a greasy film.",
    affiliate_link: "",
    benefits: [
      "Shea butter for lasting hand comfort",
      "Absorbs well enough for daytime use",
      "Soft, clean scent",
      "A tube size that travels easily",
    ],
    how_to_use: "Massage a pea-sized amount into hands and cuticles after washing and before bed. Keep a tube where you will actually use it.",
    who_its_for: "Dry hands from frequent washing, cold weather, or manual work.",
    faqs: [
      { q: "Will it leave my hands greasy?", a: "It is rich but absorbs within a minute or two. Use a smaller amount during the day and more at night." },
      { q: "Can I use it on cuticles?", a: "Yes, massaging it into cuticles helps them feel softer and look neater." },
    ],
  },
  {
    slug: "sol-de-janeiro-cheirosa-62-perfume-mist",
    name: "Cheirosa 62 Perfume Mist",
    brand: "Sol de Janeiro",
    category: "body-care",
    subcategory: "Body Mist",
    image: "/images/products/sol-de-janeiro-cheirosa-62-perfume-mist.svg",
    image_alt: "Abstract editorial artwork for Sol de Janeiro Cheirosa 62 Perfume Mist, a warm vanilla body mist spray",
    benefit: "A warm, sweet body mist with pistachio, salted caramel, and vanilla notes.",
    affiliate_link: "",
    benefits: [
      "Light mist format for all-over scent",
      "Warm gourmand notes that layer with body cream",
      "Easy to refresh through the day",
      "Suitable for hair and body",
    ],
    how_to_use: "Mist over body and hair after showering, and reapply whenever you want a refresh. Layer over the matching body cream for a longer-lasting scent.",
    who_its_for: "Anyone who loves warm, sweet scents but prefers a mist to a heavy perfume.",
    faqs: [
      { q: "How long does a body mist last?", a: "Mists are lighter than eau de parfum, so expect a few hours and plan to reapply. Layering over lotion helps." },
      { q: "Can I spray it on my hair?", a: "Yes, a light mist over hair refreshes scent between washes. Avoid soaking the roots." },
    ],
  },
  {
    slug: "ariana-grande-cloud-eau-de-parfum",
    name: "Cloud Eau de Parfum",
    brand: "Ariana Grande",
    category: "body-care",
    subcategory: "Fragrance",
    image: "/images/products/ariana-grande-cloud-eau-de-parfum.svg",
    image_alt: "Abstract editorial artwork for Ariana Grande Cloud Eau de Parfum, a soft sweet eau de parfum for everyday wear",
    benefit: "A soft, cozy eau de parfum with lavender, coconut, and warm musk notes.",
    affiliate_link: "",
    benefits: [
      "Soft, sweet scent that suits everyday wear",
      "Eau de parfum concentration for longer wear",
      "Cozy lavender and vanilla character",
      "An approachable first signature scent",
    ],
    how_to_use: "Spray on pulse points — wrists, neck, and behind the ears — from a few inches away. Two to three sprays is plenty; do not rub your wrists together.",
    who_its_for: "Anyone who likes soft, sweet, cozy fragrances for day or evening.",
    faqs: [
      { q: "What is the difference between eau de parfum and eau de toilette?", a: "Eau de parfum has a higher fragrance concentration, so it typically lasts longer and projects more than eau de toilette." },
      { q: "How do I make perfume last longer?", a: "Apply to moisturized skin, spray pulse points, and avoid rubbing. Scent also lasts well on clothing and hair." },
    ],
  },
  {
    slug: "mount-lai-gua-sha-facial-lifting-tool",
    name: "Gua Sha Facial Lifting Tool",
    brand: "Mount Lai",
    category: "beauty-tools",
    subcategory: "Facial Tools",
    image: "/images/products/mount-lai-gua-sha-facial-lifting-tool.svg",
    image_alt: "Abstract editorial artwork for Mount Lai Gua Sha Facial Lifting Tool, a gua sha facial massage tool",
    benefit: "A stone gua sha tool for a calming facial massage ritual at home.",
    affiliate_link: "",
    benefits: [
      "Smooth stone edges glide over facial oil or serum",
      "Encourages a slow, relaxing skincare ritual",
      "Helps skin look temporarily less puffy",
      "Compact and easy to clean",
    ],
    how_to_use: "Apply facial oil or a hydrating serum first, then glide the tool gently upward and outward with light pressure. Clean it after each use and never drag on dry skin.",
    who_its_for: "Anyone who enjoys facial massage as part of an evening wind-down routine.",
    faqs: [
      { q: "How much pressure should I use?", a: "Very light pressure — the tool should glide, not pull. Redness or bruising means you are pressing too hard." },
      { q: "How often can I use it?", a: "A few times a week is a good rhythm for most people. Skip it over active breakouts or irritated skin." },
    ],
  },
  {
    slug: "foreo-luna-mini-3",
    name: "LUNA mini 3 Facial Cleansing Brush",
    brand: "FOREO",
    category: "beauty-tools",
    subcategory: "Facial Tools",
    image: "/images/products/foreo-luna-mini-3.svg",
    image_alt: "Abstract editorial artwork for FOREO LUNA mini 3 Facial Cleansing Brush, a silicone facial cleansing brush",
    benefit: "A silicone facial cleansing brush for a gentle, thorough daily cleanse.",
    affiliate_link: "",
    benefits: [
      "Soft silicone touchpoints suit daily use",
      "Helps cleanser spread evenly over the face",
      "Waterproof and easy to rinse clean",
      "Rechargeable, with no brush heads to replace",
    ],
    how_to_use: "Apply cleanser to damp skin or the brush, glide in circular motions for about a minute, then rinse skin and brush. Use once or twice daily as your skin tolerates.",
    who_its_for: "Anyone who wants a more thorough cleanse without harsh scrubbing.",
    faqs: [
      { q: "Is a cleansing brush too much for sensitive skin?", a: "Silicone brushes are gentler than bristle ones, but start once a day and stop if your skin feels irritated." },
      { q: "How do I clean the brush?", a: "Rinse it after every use and let it air dry. Wash it with mild soap weekly." },
    ],
  },
  {
    slug: "revlon-one-step-volumizer-plus",
    name: "One-Step Volumizer PLUS Hair Dryer and Hot Air Brush",
    brand: "Revlon",
    category: "beauty-tools",
    subcategory: "Hair Tools",
    image: "/images/products/revlon-one-step-volumizer-plus.svg",
    image_alt: "Abstract editorial artwork for Revlon One-Step Volumizer PLUS Hair Dryer and Hot Air Brush, a hair dryer brush for at-home blowouts",
    benefit: "A dryer brush that dries and styles hair in one step for a bouncy blowout look.",
    affiliate_link: "",
    benefits: [
      "Dries and smooths hair at the same time",
      "Oval brush shape adds volume at the roots",
      "Multiple heat settings for different hair types",
      "A simpler routine than a dryer plus round brush",
    ],
    how_to_use: "Towel-dry hair until damp, apply heat protectant, then work in sections from roots to ends, rotating the brush for volume. Finish with a cool shot if your model offers it.",
    who_its_for: "Medium to long hair that wants an at-home blowout without juggling two tools.",
    faqs: [
      { q: "Can I use it on soaking-wet hair?", a: "It works best on damp, towel-dried hair. Starting soaking wet takes longer and stresses hair more." },
      { q: "Do I still need heat protectant?", a: "Yes — it is still a heated tool, so a heat protectant spray beforehand is a sensible step." },
    ],
  },
  {
    slug: "wet-brush-original-detangler",
    name: "Original Detangler Hair Brush",
    brand: "Wet Brush",
    category: "beauty-tools",
    subcategory: "Hair Tools",
    image: "/images/products/wet-brush-original-detangler.svg",
    image_alt: "Abstract editorial artwork for Wet Brush Original Detangler Hair Brush, a detangling hair brush for wet hair",
    benefit: "A flexible-bristle brush that detangles wet hair with less pulling and breakage.",
    affiliate_link: "",
    benefits: [
      "Flexible bristles glide through knots gently",
      "Made for detangling wet, fragile hair",
      "Suitable for straight, wavy, and curly hair",
      "Comfortable handle for everyday use",
    ],
    how_to_use: "Start at the ends and work upward in sections, holding hair above the knot to reduce pulling. Use on wet or dry hair.",
    who_its_for: "Anyone whose hair tangles after washing, including kids and curly hair types.",
    faqs: [
      { q: "Is it safe on wet hair?", a: "Yes, that is what it is designed for — wet hair is fragile, and flexible bristles reduce the force needed to detangle." },
      { q: "Can I use it with a blow-dryer?", a: "The original model is not made for high heat. Look for a heat-friendly version if you blow-dry with a brush." },
    ],
  },
  {
    slug: "real-techniques-everyday-essentials-brush-set",
    name: "Everyday Essentials Makeup Brush Set",
    brand: "Real Techniques",
    category: "beauty-tools",
    subcategory: "Makeup Brushes",
    image: "/images/products/real-techniques-everyday-essentials-brush-set.svg",
    image_alt: "Abstract editorial artwork for Real Techniques Everyday Essentials Makeup Brush Set, a makeup brush set for beginners",
    benefit: "A versatile brush set covering foundation, blush, shadow, and blending basics.",
    affiliate_link: "",
    benefits: [
      "Covers the core face and eye brushes most routines need",
      "Soft synthetic bristles that wash easily",
      "Shaped handles that are comfortable to hold",
      "A sensible starter set or travel set",
    ],
    how_to_use: "Use the larger brushes for foundation, powder, and blush, and the smaller ones for eyeshadow and detail work. Wash brushes weekly with mild soap and dry flat.",
    who_its_for: "Makeup beginners building a kit, and anyone replacing worn-out brushes.",
    faqs: [
      { q: "How often should I wash makeup brushes?", a: "Weekly for face brushes you use daily, and at least every two weeks for eye brushes. Clean brushes apply makeup more smoothly." },
      { q: "Are synthetic bristles okay?", a: "Yes — modern synthetic bristles work well with cream and powder products and are easy to clean." },
    ],
  },
  {
    slug: "slip-silk-pillowcase",
    name: "Silk Pillowcase",
    brand: "Slip",
    category: "beauty-tools",
    subcategory: "Sleep & Silk",
    image: "/images/products/slip-silk-pillowcase.svg",
    image_alt: "Abstract editorial artwork for Slip Silk Pillowcase, a silk pillowcase for hair and skin",
    benefit: "A smooth silk pillowcase that is gentle on hair and skin overnight.",
    affiliate_link: "",
    benefits: [
      "Smooth surface means less friction on hair",
      "Helps hair look less frizzy in the morning",
      "Feels cool and soft against skin",
      "A simple upgrade to a nightly routine",
    ],
    how_to_use: "Use it as your regular pillowcase and wash it gently according to the care label, ideally in a mesh laundry bag on a delicate cycle.",
    who_its_for: "Frizz-prone or curly hair, and anyone who wakes up with creased skin or tangled hair.",
    faqs: [
      { q: "How do I wash a silk pillowcase?", a: "Use a gentle cycle with mild detergent in a mesh bag, or hand wash. Air dry away from direct sun." },
      { q: "Does it replace a hair wrap or bonnet?", a: "It reduces friction, but very curly or protective styles may still benefit from a bonnet or wrap as well." },
    ],
  },
  {
    slug: "heeta-scalp-massager-shampoo-brush",
    name: "Scalp Massager Shampoo Brush",
    brand: "HEETA",
    category: "beauty-tools",
    subcategory: "Scalp Care",
    image: "/images/products/heeta-scalp-massager-shampoo-brush.svg",
    image_alt: "Abstract editorial artwork for HEETA Scalp Massager Shampoo Brush, a scalp massager shampoo brush",
    benefit: "A handheld scalp brush that makes shampooing feel like a mini massage.",
    affiliate_link: "",
    benefits: [
      "Soft silicone bristles massage while you shampoo",
      "Helps shampoo reach the scalp through thick hair",
      "Comfortable grip, even with soapy hands",
      "Suitable for wet or dry scalp massage",
    ],
    how_to_use: "Apply shampoo, then move the brush in small circles over the scalp with light pressure. Rinse hair and brush, and let the brush air dry.",
    who_its_for: "Thick hair that is hard to wash thoroughly, and anyone who enjoys scalp massage.",
    faqs: [
      { q: "How hard should I press?", a: "Light pressure is enough. Pressing hard or scrubbing fast can irritate the scalp." },
      { q: "Can I use it on dry hair?", a: "Yes, a gentle dry massage before washing feels relaxing and helps loosen product build-up." },
    ],
  },
  {
    slug: "laneige-lip-sleeping-mask-berry",
    name: "Lip Sleeping Mask — Berry",
    brand: "Laneige",
    category: "lip-care-makeup",
    subcategory: "Lip Masks",
    image: "/images/products/laneige-lip-sleeping-mask-berry.svg",
    image_alt: "Abstract editorial artwork for Laneige Lip Sleeping Mask — Berry, a overnight lip sleeping mask for dry lips",
    benefit: "An overnight lip mask that leaves lips feeling soft and smooth by morning.",
    affiliate_link: "",
    benefits: [
      "Rich balm texture that stays on overnight",
      "Lips feel softer and look smoother by morning",
      "Sweet berry scent",
      "A small amount lasts a long time",
    ],
    how_to_use: "Apply a generous layer to lips before bed. In the morning, gently wipe away any residue and follow with your usual lip balm.",
    who_its_for: "Dry, flaky lips, especially in winter or after a day outdoors.",
    faqs: [
      { q: "Can I use it during the day?", a: "Yes, a thin layer works as a glossy balm, though the rich texture is designed for overnight use." },
      { q: "How often should I use a lip mask?", a: "Nightly is fine for most people, or a few times a week if your lips only get dry occasionally." },
    ],
  },
  {
    slug: "aquaphor-healing-ointment",
    name: "Healing Ointment",
    brand: "Aquaphor",
    category: "lip-care-makeup",
    subcategory: "Lip Balms",
    image: "/images/products/aquaphor-healing-ointment.svg",
    image_alt: "Abstract editorial artwork for Aquaphor Healing Ointment, a petrolatum ointment for chapped lips",
    benefit: "A simple petrolatum ointment that protects dry, chapped-feeling lips.",
    affiliate_link: "",
    benefits: [
      "Petrolatum base seals in moisture",
      "Fragrance-free and suitable for sensitive skin",
      "Also useful on dry cuticles and rough patches",
      "A tube lasts a long time",
    ],
    how_to_use: "Apply a thin layer to lips as needed, especially before bed and before going out in cold or windy weather.",
    who_its_for: "Chronically dry lips and anyone who prefers fragrance-free, no-fuss lip care.",
    faqs: [
      { q: "Is it just for lips?", a: "No — it is a multipurpose ointment people also use on cuticles, elbows, and other dry patches." },
      { q: "Can I wear it under lipstick?", a: "A very thin layer blotted down can work, but thick layers will make lipstick slide. Apply it at night instead." },
    ],
  },
  {
    slug: "nyx-fat-oil-lip-drip",
    name: "Fat Oil Lip Drip",
    brand: "NYX Professional Makeup",
    category: "lip-care-makeup",
    subcategory: "Lip Oils",
    image: "/images/products/nyx-fat-oil-lip-drip.svg",
    image_alt: "Abstract editorial artwork for NYX Professional Makeup Fat Oil Lip Drip, a tinted lip oil with glossy finish",
    benefit: "A tinted lip oil with a glossy finish that keeps lips feeling comfortable.",
    affiliate_link: "",
    benefits: [
      "Glossy shine without a sticky feel",
      "Sheer tint that suits everyday makeup",
      "Oils help lips feel soft while you wear it",
      "Large doe-foot applicator for quick application",
    ],
    how_to_use: "Swipe over bare lips for a sheer tint, or layer over lip liner or lipstick for extra shine. Reapply as needed through the day.",
    who_its_for: "Anyone who wants color and shine with a more comfortable feel than traditional gloss.",
    faqs: [
      { q: "Is a lip oil the same as lip gloss?", a: "Lip oils are usually thinner and more conditioning-feeling, with sheer color. Glosses tend to be thicker and shinier." },
      { q: "How long does the tint last?", a: "Expect a few hours of shine, fading gradually. It is easy to reapply without a mirror." },
    ],
  },
  {
    slug: "maybelline-lifter-gloss",
    name: "Lifter Gloss",
    brand: "Maybelline New York",
    category: "lip-care-makeup",
    subcategory: "Lip Oils",
    image: "/images/products/maybelline-lifter-gloss.svg",
    image_alt: "Abstract editorial artwork for Maybelline New York Lifter Gloss, a hydrating lip gloss for fuller-looking lips",
    benefit: "A hydrating-feeling lip gloss with hyaluronic acid and a fuller-looking finish.",
    affiliate_link: "",
    benefits: [
      "Glossy finish that makes lips look fuller",
      "Hyaluronic acid formula feels comfortable",
      "Sheer, wearable shades for daily makeup",
      "Layers well over lipstick",
    ],
    how_to_use: "Apply to bare lips or over lipstick, starting at the center and blending outward. Reapply after eating or drinking.",
    who_its_for: "Anyone who wants shine and a fuller-looking lip without a sticky texture.",
    faqs: [
      { q: "Does it tingle like a plumping gloss?", a: "It is a hydrating gloss rather than a strong tingling plumper, so it feels comfortable for most people." },
      { q: "Can I wear it alone?", a: "Yes, the sheer shades are made to wear alone for an easy everyday look." },
    ],
  },
  {
    slug: "maybelline-lash-sensational-sky-high-mascara",
    name: "Lash Sensational Sky High Mascara",
    brand: "Maybelline New York",
    category: "lip-care-makeup",
    subcategory: "Mascara",
    image: "/images/products/maybelline-lash-sensational-sky-high-mascara.svg",
    image_alt: "Abstract editorial artwork for Maybelline New York Lash Sensational Sky High Mascara, a lengthening mascara for longer-looking lashes",
    benefit: "A lengthening mascara with a flexible brush that reaches corner lashes.",
    affiliate_link: "",
    benefits: [
      "Lengthening effect without heavy clumping",
      "Flexible brush bends to coat every lash",
      "Buildable for a natural or bolder look",
      "Removes easily with makeup remover",
    ],
    how_to_use: "Wiggle the brush at the roots and sweep upward. Add a second coat while the first is still slightly wet for more length.",
    who_its_for: "Anyone who wants longer-looking lashes with a lightweight feel.",
    faqs: [
      { q: "How do I avoid clumps?", a: "Wipe excess product off the brush, apply thin coats, and avoid pumping the wand, which pushes air into the tube." },
      { q: "When should I replace mascara?", a: "Replace it about every three months, or sooner if it dries out or smells off." },
    ],
  },
  {
    slug: "rare-beauty-soft-pinch-liquid-blush",
    name: "Soft Pinch Liquid Blush",
    brand: "Rare Beauty",
    category: "lip-care-makeup",
    subcategory: "Blush",
    image: "/images/products/rare-beauty-soft-pinch-liquid-blush.svg",
    image_alt: "Abstract editorial artwork for Rare Beauty Soft Pinch Liquid Blush, a liquid blush for a natural flush",
    benefit: "A pigmented liquid blush that blends into a natural-looking flush.",
    affiliate_link: "",
    benefits: [
      "Highly pigmented — one dot goes a long way",
      "Blends smoothly over foundation or bare skin",
      "Dewy finish that looks like skin",
      "Buildable from sheer to bold",
    ],
    how_to_use: "Dot a small amount onto the apples of the cheeks and blend upward with fingers, a brush, or a sponge. Start with less than you think you need.",
    who_its_for: "Anyone who wants a natural flush that lasts through the day.",
    faqs: [
      { q: "How much should I apply?", a: "Start with one small dot per cheek. It is easy to add more and harder to take away." },
      { q: "Does it work on bare skin?", a: "Yes, it blends well over moisturizer or sunscreen for a minimal makeup day." },
    ],
  },
  {
    slug: "charlotte-tilbury-airbrush-flawless-setting-spray",
    name: "Airbrush Flawless Setting Spray",
    brand: "Charlotte Tilbury",
    category: "lip-care-makeup",
    subcategory: "Setting Spray",
    image: "/images/products/charlotte-tilbury-airbrush-flawless-setting-spray.svg",
    image_alt: "Abstract editorial artwork for Charlotte Tilbury Airbrush Flawless Setting Spray, a makeup setting spray for longer wear",
    benefit: "A setting spray that helps makeup look fresh and last longer through the day.",
    affiliate_link: "",
    benefits: [
      "Fine mist that does not disturb makeup",
      "Helps makeup resist fading and creasing",
      "Leaves a natural, skin-like finish",
      "Suitable for everyday and occasion makeup",
    ],
    how_to_use: "Hold the bottle at arm's length and mist in an X and T motion over finished makeup. Let it dry without touching your face.",
    who_its_for: "Anyone whose makeup fades by midday, or who wants makeup to last for an event.",
    faqs: [
      { q: "When do I apply setting spray?", a: "As the final step over all makeup. Some people also mist between layers for extra staying power." },
      { q: "Will it make my skin look shiny?", a: "It dries to a natural finish rather than a wet shine, so skin looks like skin." },
    ],
  },
];

export function productsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function productsBySubcategory(category: string, subcategory: string): Product[] {
  const sub = subcategory.trim().toLowerCase();
  return PRODUCTS.filter(
    (p) => p.category === category && p.subcategory.toLowerCase() === sub,
  );
}

export function getProduct(category: string, slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.category === category && p.slug === slug);
}

/** Same-category products, excluding the product itself. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const same = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  );
  return [
    ...same.filter((p) => p.subcategory === product.subcategory),
    ...same.filter((p) => p.subcategory !== product.subcategory),
  ].slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return PRODUCTS.filter((p) => {
    const haystack = [p.name, p.brand, p.category, p.subcategory, p.benefit, ...p.benefits]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

/** Canonical on-site path for a product page. */
export function productPath(product: Product): string {
  return `/${product.category}/${product.slug}`;
}

