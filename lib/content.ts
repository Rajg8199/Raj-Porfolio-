/* ==========================================================================
   SITE CONTENT: single source of truth.
   Every section reads from this file. Search for "TODO(raj)" to find the
   values that still need your input. Nothing here is a metric or a quote
   that hasn't been verified: keep it that way.
   ========================================================================== */

export const site = {
  name: "Raj Gupta",
  role: "Shopify Developer",
  roleLong: "Shopify Frontend Developer & E-commerce Specialist",
  email: "rajg8199@gmail.com",
  phone: "+91 7256808114",
  phoneHref: "tel:+917256808114",
  location: "India",
  locationLong: "Raxaul, Bihar, India",
  timezone: "Asia/Kolkata",
  tzLabel: "IST",
  available: true,
  availability: "Available for new projects",
  url: "https://rajgupta8199.vercel.app", // swap for a custom domain if you buy one
  portrait: "/raj-portrait.jpg",
  /** Paste the code from Google Search Console's "HTML tag" method to verify the site. */
  googleVerification: "", // TODO(raj): e.g. "abc123..." from <meta name="google-site-verification" content="abc123...">
  socials: {
    linkedin: "", // TODO(raj): paste your LinkedIn profile URL; the link stays hidden until set
    github: "https://github.com/Rajg8199",
  },
} as const;

export const hero = {
  lineOne: "Building Shopify experiences",
  lineTwo: "that turn visitors into customers.",
  sub: "I'm Raj Gupta, a Shopify Developer specializing in custom storefronts, conversion-focused experiences and e-commerce development.",
};

/* ------------------------------ About ------------------------------ */

export const about = {
  heading: "Hey, I'm Raj.",
  lead: "I build Shopify storefronts for D2C brands: custom sections, product pages that do the selling, and the quiet technical work that keeps a store fast and findable.",
  stats: [
    { label: "Based in", value: "India", note: "Working remotely, IST" },
    { label: "Building since", value: "2022", note: "QA → frontend → Shopify" },
    { label: "Storefronts", value: "20+", note: "Built & maintained at Inweave" },
  ],
  specialties: [
    "Custom Shopify themes",
    "Liquid sections & blocks",
    "Product page (PDP) builds",
    "CRO & storefront speed",
    "Technical SEO & schema",
  ],
  long: [
    "I started in quality assurance, testing production software and learning exactly how interfaces break. That habit stuck: I build storefronts expecting every edge case, every slow 4G connection and every app that wants to inject one more script.",
    "From there I moved into frontend development, leading the build of an education platform, and then into Shopify full time. I've built and maintained more than twenty storefronts for international clients, and today I work on Indian and global D2C brands across fashion, wellness, pet food and intimate wellness.",
    "Most of my week is spent inside Liquid: custom sections a marketing team can actually configure, product pages rebuilt for clarity, offer and banner systems, and the technical SEO that lets a store be found.",
  ],
};

/* ------------------------------ Brands ------------------------------ */

/** Brands from the projects below plus the client list on my résumé. */
export const brands = [
  "Colorland Toys",
  "Okhai",
  "Uwears",
  "Haura",
  "Naughty Rituals",
  "Laurel & Stich",
  "Anything Vegan",
  "Thrillerrr",
  "Mimamsaa",
  "OMMI",
  "RCasa",
  "GoodEats Nutrition",
  "Tassel Tales",
  "Nord",
  "Meraki Medicinal",
  "Rip Tie Hair",
  "StickyGrippy",
  "THRIVE Cycling",
  "Honey Cloudz",
  "The Lavish Goat",
  "Norse Organics",
];

/* ------------------------------ Projects ------------------------------ */

export type Result = {
  /** The figure, as measured. */
  value: string;
  label: string;
  /** Before → after, or other context for the figure. */
  note?: string;
};

export type Project = {
  slug: string;
  name: string;
  url?: string;
  category: string;
  summary: string;
  tags: string[];
  /** Case-study copy. Drafted from my own work folders; review before publishing. */
  overview: string;
  /** Optional: leave out until I can say something true and specific. */
  challenge?: string;
  contribution: string[];
  approach?: string;
  outcome: string;
  /** Measured figures only, as reported by the store's own analytics or audits. */
  results?: Result[];
  /** Where the figures come from and what they don't show. Shown under the results. */
  resultsNote?: string;
  tone: "canvas" | "pine" | "sage" | "slate";
  /** Page colour while this project's card is hovered. Dark enough for cream text. */
  wash?: string;
};

export const projects: Project[] = [
  {
    slug: "colorland-toys",
    wash: "#1d4a86",
    name: "Colorland Toys",
    url: "https://colorlandtoys.com/",
    category: "Toys · UAE",
    summary: "A UAE toy store, rebuilt for conversion and found by Google and ChatGPT.",
    tags: ["Product page & CRO", "Arabic", "SEO & AI search"],
    overview:
      "Colorland Toys is a UAE toy retailer with a large catalogue: around a thousand products across hundreds of collections, sold in English and Arabic.",
    challenge:
      "The store needed a stronger homepage, product page and cart, Arabic translations that read properly, and search groundwork across a catalogue too big to fix by hand, for Google and for AI assistants like ChatGPT.",
    contribution: [
      "Homepage redesign",
      "Product page migration and CRO",
      "Cart drawer redesign",
      "Arabic translations",
      "SEO for 1,000 products and 572 collections",
      "AI search (AIO): a custom llms.txt and schema clean-up",
    ],
    approach:
      "Conversion work on the homepage, product page and cart ran alongside catalogue-wide SEO, so the extra search traffic landed on pages built to sell.",
    outcome:
      "Google organic orders and revenue both rose in the month after the work, and so did orders referred by ChatGPT.",
    results: [
      { value: "+72%", label: "Google organic revenue", note: "AED 38.6k → 66.5k" },
      { value: "+23%", label: "Google organic orders", note: "127 → 156" },
      { value: "10 → 19", label: "Orders referred by ChatGPT", note: "Same comparison" },
      { value: "68", label: "ChatGPT orders this year", note: "AED 19,167 · 11,127 sessions" },
    ],
    resultsNote:
      "Store analytics, comparing 25 Sep – 24 Oct with 25 Oct – 25 Nov 2026. The year-to-date ChatGPT figures run to the end of that period.",
    tone: "canvas",
  },
  {
    slug: "thrillerrr",
    wash: "#7c1d3a",
    name: "Thrillerrr",
    url: "https://www.thrillerrr.in/",
    category: "Intimate wellness · India",
    summary: "A playful, discreet intimate-wellness brand for India.",
    tags: ["Speed", "Offers & upsells", "Landing pages"],
    overview:
      "Thrillerrr is an Indian intimate-wellness brand with a bold, playful identity and a busy promotions calendar.",
    challenge:
      "Frequent offers had to launch quickly and cleanly while the mobile product page, weighed down by heavy media and apps, became fast and stable enough to shop on.",
    contribution: [
      "43 delivered items across the store",
      "Brand landing page and a landing-page migration",
      "Cart upsells and tiered offers",
      "Product page delivery and trust blocks",
      "About Us page",
      "29 SEO blog posts",
    ],
    approach:
      "Offers were built as configurable sections so the team could schedule campaigns themselves; the product page was slimmed by cutting what it loaded, not what it showed.",
    outcome:
      "The mobile product page now loads a tenth of the data it used to, paints its main content five seconds sooner and no longer jumps around as it loads.",
    results: [
      { value: "60.2 → 6.4 MB", label: "Mobile product page weight" },
      { value: "13.7 → 8.5 s", label: "Largest Contentful Paint" },
      { value: "0.3 → 0.02", label: "Cumulative Layout Shift" },
    ],
    resultsNote: "Mobile product page, measured before and after the speed work.",
    tone: "sage",
  },
  {
    slug: "uwears",
    wash: "#1c4a58",
    name: "Uwears",
    url: "https://www.uwears.store/",
    category: "Uniforms & workwear",
    summary: "Scrubs, chef coats and work uniforms for teams across India.",
    tags: ["Redesign", "Technical SEO", "Structured data"],
    overview:
      "Uwears sells scrub suits, chef coats and work uniforms to hospitals, hotels and restaurants across India. The catalogue is broad, sizing matters, and much of the traffic arrives from search.",
    challenge:
      "A large, multi-industry catalogue had to stay easy to browse and buy in bulk, while every product, collection and image needed complete, valid search data.",
    contribution: [
      "Homepage, collection and product page redesign",
      "Product page upsell block",
      "Bulk-order discount",
      "33 blog posts",
      "llms.txt for AI crawlers",
      "Full SEO coverage: products, collections, image alt text and schema",
    ],
    approach:
      "Every change was backed up first and shipped in small, reversible steps, with structured data validated before and after.",
    outcome:
      "Every product, collection and URL on the store now carries complete SEO data and valid schema.",
    results: [
      { value: "388 / 388", label: "Products optimised" },
      { value: "92 / 92", label: "Collections optimised" },
      { value: "2,791", label: "Image alt texts written" },
      { value: "576", label: "URLs with valid schema", note: "All of them" },
    ],
    resultsNote:
      "It also showed #1 for “scrub suits online india” and “chef coat online india” in a manual Google check. That check is personalised, not Search Console data.",
    tone: "canvas",
  },
  {
    slug: "okhai",
    wash: "#8a4a1f",
    name: "Okhai",
    url: "https://okhai.org/",
    category: "Handcrafted apparel · India",
    summary: "Handcrafted clothing made by artisan women across India.",
    tags: ["Technical SEO", "Product data", "Collections"],
    overview:
      "Okhai sells handcrafted apparel made by artisan communities across India, with a large catalogue and regular sales events.",
    challenge:
      "Product and collection pages needed search-ready titles, descriptions and structure without changing how the store looks or sells.",
    contribution: ["SEO on 250 products", "SEO on 50 collections"],
    approach:
      "SEO was applied page by page to the products and collections that matter most, leaving the storefront design untouched.",
    outcome:
      "The store had a strong autumn: October was its best month since March 2025. That is store-wide performance, not a result of the SEO work alone.",
    results: [
      { value: "250 + 50", label: "Products and collections optimised" },
      { value: "₹2.35 Cr", label: "Store sales, Sep – Nov 2026", note: "4,777 orders · +16% on the previous 3 months" },
      { value: "₹1.03 Cr", label: "October 2026 sales", note: "Best month since March 2025" },
    ],
    resultsNote:
      "Sales figures are for the whole store. Google search sales also rose, but almost all of that came from the 3–8 Nov sale, so I don't present it as SEO growth.",
    tone: "sage",
  },
  {
    slug: "haura",
    wash: "#a8492a",
    name: "Haura",
    url: "https://haura.com/",
    category: "Supplements · Switzerland",
    summary: "A biomimetic multivitamin brand, designed and made in Switzerland.",
    tags: ["Theme migration", "Product page", "Multilingual"],
    overview:
      "Haura is a Swiss supplement brand selling a 34-ingredient biomimetic multivitamin to French- and English-speaking customers.",
    challenge:
      "The product page had been built in a page builder (Replo). The brand needed it rebuilt natively in the theme, in two languages, without losing content or SEO.",
    contribution: [
      "Migrated the product page from Replo into native theme sections",
      "Theme migration work across the storefront",
      "French and English content handling",
      "Product schema for the migrated page",
      "Seasonal promotion setup (Black Friday)",
    ],
    approach:
      "I archived the original page-builder output first, rebuilt it section by section in Liquid, and QA'd the new product page against the original before switching over.",
    outcome: "Live on haura.com. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "naughty-rituals",
    wash: "#5e2333",
    name: "Naughty Rituals",
    url: "https://naughtyrituals.com/",
    category: "Lingerie · India",
    summary: "A lingerie label built on feeling confident in your own skin.",
    tags: ["Cart & offers", "Product page", "Content"],
    overview:
      "Naughty Rituals is an Indian lingerie brand with an editorial, romantic visual identity and a strong campaign calendar.",
    challenge:
      "Campaign-heavy merchandising had to coexist with a cart that nudges shoppers to spend more, clean product pages and a regular content programme.",
    contribution: [
      "Cart progress bar and auto-applied coupon",
      "Best sellers in the cart",
      "Our Story page",
      "Collection banners",
      "Product page update",
      "26 blog posts",
    ],
    approach:
      "Campaign pieces were built as reusable sections so new drops could launch without new code each time.",
    outcome: "Live on naughtyrituals.com. I haven't measured an uplift for this work yet.",
    tone: "sage",
  },
  {
    slug: "laurel-and-stich",
    wash: "#5b4632",
    name: "Laurel & Stich",
    url: "https://laurelandstich.com/",
    category: "Womenswear · India",
    summary: "Considered womenswear, scarves and accessories with a quiet, heritage feel.",
    tags: ["Product page", "Launches", "SEO & AI search"],
    overview:
      "Laurel & Stich sells womenswear, scarves and accessories with a heritage-inspired, editorial look.",
    challenge:
      "Seasonal launches and campaigns needed to feel native to an elegant brand, while product pages and search data stayed clean.",
    contribution: [
      "Product page rebuild",
      "Womenswear and winter collection launches",
      "Christmas theme",
      "Wishlist",
      "SEO and AI search work: 158 of 158 URLs clean",
    ],
    approach:
      "Every live change went through a theme backup first, with campaign styling held to the brand's typography and palette.",
    outcome: "Live on laurelandstich.com, with every URL passing the SEO checks. I haven't measured a sales uplift yet.",
    results: [{ value: "158 / 158", label: "URLs clean for SEO and AI search" }],
    tone: "canvas",
  },
  {
    slug: "rcasa",
    wash: "#6a1d1d",
    name: "RCasa",
    url: "https://www.r-casa.in/",
    category: "Home decor · India",
    summary: "Home decor, with a product page built to sell the whole set.",
    tags: ["Product page", "Offers", "Technical SEO"],
    overview: "RCasa is an Indian home-decor brand selling pieces that are often bought together.",
    challenge:
      "Shoppers needed help choosing colours and completing a set, and Delhi NCR customers needed to know they could get it the same day.",
    contribution: [
      "“Complete the set” on the product page",
      "Colour swatches",
      "Same-day delivery countdown for Delhi NCR",
      "WEDDING15 offer",
      "Collection SEO and llms.txt",
    ],
    approach:
      "Each addition answers a buying question on the product page itself, so shoppers don't have to leave it to decide.",
    outcome: "Live on r-casa.in. I haven't measured an uplift for this work yet.",
    tone: "sage",
  },
  {
    slug: "anything-vegan",
    wash: "#2c5a37",
    name: "Anything Vegan",
    url: "https://anythingvegan.ae/",
    category: "Pet food · UAE",
    summary: "The UAE's plant-based pet food distributor.",
    tags: ["Product page", "Subscriptions", "Content"],
    overview:
      "Anything Vegan is a UAE distributor of AAFCO-approved, plant-based pet food, delivering across the Emirates.",
    challenge:
      "Pet owners need reassurance before switching food, and regular buyers needed an easy way to subscribe.",
    contribution: [
      "Product page revamp with a subscription picker (in preview at last check)",
      "Out-of-stock handling across the catalogue",
      "Blog publishing",
    ],
    approach:
      "The product page work was checked against a full PDP checklist (gallery, variants, add to cart, trust content) before launch.",
    outcome:
      "Live on anythingvegan.ae. It showed #1 for “vegan dog food uae” in a manual Google check, which is personalised, not Search Console data.",
    tone: "canvas",
  },
  {
    slug: "mimamsaa",
    wash: "#3b3833",
    name: "Mimamsaa",
    url: "https://mimamsaa.com/",
    category: "Occasion wear · India",
    summary: "Thoughtful design and timeless style, rooted in Indian craft.",
    tags: ["Product launches", "SEO & AI search", "Catalogue"],
    overview:
      "Mimamsaa is an Indian occasion-wear label with a minimal, gallery-like storefront and craft-led collections.",
    challenge:
      "New collections had to launch cleanly on an image-led storefront that gives search engines and AI assistants little text to read.",
    contribution: [
      "Rumi Edit and PYRAS product launches",
      "Phoolkari catalogue",
      "llms.txt for AI crawlers",
      "SEO and AI search work",
    ],
    approach:
      "Search context was added through metadata and structured data rather than visible copy, so the storefront stays visually unchanged.",
    outcome: "Live on mimamsaa.com. I haven't measured an uplift for this work yet.",
    tone: "sage",
  },
  {
    slug: "goodeats-nutrition",
    wash: "#1d4a32",
    name: "GoodEats Nutrition",
    url: "https://www.goodeatsnutrition.com/",
    category: "Nutrition · UAE",
    summary: "A UAE nutrition brand, audited end to end and tuned for search every week.",
    tags: ["UX audit", "SEO & AI search", "Tracking"],
    overview: "GoodEats Nutrition is a UAE health and nutrition brand selling teas and wellness products.",
    challenge: "The brand wanted to know where the store was losing shoppers and search visibility, before deciding what to fix.",
    contribution: [
      "Full UI/UX, SEO and AI search audit (store scored 75/100)",
      "Meta tracking check",
      "Weekly SEO work",
    ],
    approach: "The audit scored the store against a fixed checklist, so fixes could be prioritised and re-checked week by week.",
    outcome:
      "It showed #1 for “lean tea uae” in a manual Google check, which is personalised, not Search Console data. I haven't measured a sales uplift.",
    tone: "canvas",
  },
  {
    slug: "tassel-tales",
    wash: "#72194a",
    name: "Tassel Tales",
    url: "https://tasseltales.in/",
    category: "Kids' ethnic wear · India",
    summary: "Ethnic wear for kids, given a clean technical SEO base.",
    tags: ["SEO audit", "Metadata", "Schema"],
    overview: "Tassel Tales sells ethnic wear for children in India.",
    challenge: "The store's product metadata and technical SEO files needed a thorough clean-up.",
    contribution: [
      "SEO audit",
      "70 product meta descriptions rewritten",
      "robots.txt, llms.txt and schema fixes",
    ],
    approach: "Audit first, then fix the highest-impact pages, so every change maps back to a finding.",
    outcome: "Live on tasseltales.in. I haven't measured an uplift for this work yet.",
    tone: "sage",
  },
  {
    slug: "ommi",
    wash: "#46632a",
    name: "OMMI",
    url: "https://tryommi.com/",
    category: "Kids' nutrition · USA",
    summary: "A whole-food daily supplement for kids, built for its pre-launch.",
    tags: ["Shopify development", "Landing page", "Pre-launch"],
    overview:
      "OMMI is a US whole-food nutrition brand for kids. I worked on the storefront while at Inweave Studios.",
    challenge:
      "Before launch, the store had to explain the product, build trust with parents and capture early-access sign-ups.",
    contribution: [
      "Storefront development at Inweave Studios",
      "Pre-launch landing experience with early-access capture",
      "Responsive build tuned for mobile",
    ],
    approach:
      "Built mobile-first with reusable sections so the page could grow from pre-launch into a full store.",
    outcome: "Live on tryommi.com. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "sticky-grippy",
    wash: "#1b2a5c",
    name: "StickyGrippy",
    url: "https://stickygrippy.com/",
    category: "Phone accessories · USA",
    summary: "A suction phone mount for filming hands-free, sold in more than 20 colours.",
    tags: ["Shopify development"],
    overview:
      "StickyGrippy sells a thin silicone suction mount that sticks a phone to mirrors, glass and other smooth surfaces. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "Live on stickygrippy.com.",
    tone: "sage",
  },
  {
    slug: "nord-fragrances",
    wash: "#3d3a36",
    name: "Nord",
    url: "https://nordfragrances.com/",
    category: "Fragrance · Europe",
    summary: "Refillable solid perfume in a pocket-sized metal case.",
    tags: ["Shopify development"],
    overview:
      "Nord makes alcohol-free solid perfume in a refillable metal case, designed in the Netherlands. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "The brand has since moved to nordscents.com, where the original address now leads. The screenshots show that current site, which may differ from the version I worked on.",
    tone: "canvas",
  },
  {
    slug: "thrive-cycling",
    wash: "#12306e",
    name: "THRIVE Cycling",
    url: "https://www.thrivecycling.io/",
    category: "Sports tech · Cycling",
    summary: "A smart ring, training app and supplements built for cyclists.",
    tags: ["Shopify development"],
    overview:
      "THRIVE Cycling sells HELIOS, a smart ring for cyclists, alongside a training and nutrition app and personalised supplements. I worked on its Shopify storefront.",
    contribution: ["Shopify storefront development"], // TODO(raj): list what you built here
    outcome: "Live on thrivecycling.io.",
    tone: "sage",
  },
  {
    slug: "rip-tie-hair",
    wash: "#46266b",
    name: "Rip Tie Hair",
    url: "https://www.riptiehair.com/",
    category: "Hair accessories · USA",
    summary: "Tangle-free, wrap-around hair ties, as seen on Shark Tank.",
    tags: ["Shopify development"],
    overview:
      "Rip Tie makes waterproof, wrap-around hair ties for sport, swimming and sleep, and has appeared on Shark Tank. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "Live on riptiehair.com.",
    tone: "canvas",
  },
  {
    slug: "meraki-medicinal",
    wash: "#1f4a7a",
    name: "Meraki Medicinal",
    url: "https://www.merakimedicinal.com/",
    category: "Supplements · USA",
    summary: "A Las Vegas supplement brand best known for its Meraki Blu drops.",
    tags: ["Shopify development"],
    overview:
      "Meraki Medicinal sells supplements made in the USA, as one-off orders and subscriptions, plus a line of branded apparel. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "Live on merakimedicinal.com.",
    tone: "sage",
  },
  {
    slug: "the-lavish-goat",
    wash: "#7a1f52",
    name: "The Lavish Goat",
    url: "https://thelavishgoat.com/",
    category: "Bath & body · USA",
    summary: "Handcrafted bath bombs, shower steamers and soaps.",
    tags: ["Shopify development"],
    overview:
      "The Lavish Goat is a women-owned bath and body brand selling to shoppers directly, and to businesses through bulk, wholesale and private label. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "Live on thelavishgoat.com.",
    tone: "canvas",
  },
  {
    slug: "honey-cloudz",
    wash: "#1d5568",
    name: "Honey Cloudz",
    url: "https://www.honeycloudz.com/",
    category: "Intimates · USA",
    summary: "Lightweight breast forms and non-slip bra inserts, for after surgery or every day.",
    tags: ["Shopify development"],
    overview:
      "Honey Cloudz designs lightweight breast forms and bra inserts with a patented non-slip grip, for women after breast surgery and for everyday wear. I worked on the store at Inweave Studios, where I built reusable theme sections, integrated apps and fixed performance and mobile issues across more than 20 storefronts.",
    contribution: ["Shopify storefront development at Inweave Studios"], // TODO(raj): list what you built here
    outcome: "Live on honeycloudz.com.",
    tone: "sage",
  },
];

export const projectImage = (slug: string, shot: "desktop" | "desktop-2" | "mobile" = "desktop") =>
  `/work/${slug}/${shot}.jpg`;

/* ------------------------------ Services ------------------------------ */

export const services = [
  {
    title: "Shopify development",
    summary: "Storefronts built properly, from the theme up.",
    body: "Custom Shopify storefronts, theme customisation and Shopify Liquid development that your team can maintain after launch.",
    includes: ["Custom themes", "Liquid", "Theme migrations", "App integration"],
  },
  {
    title: "Custom sections",
    summary: "Blocks your marketing team can actually use.",
    body: "Reusable Shopify sections, dynamic content with metafields and metaobjects, and advanced product page experiences.",
    includes: ["Reusable sections", "Metafields", "Product pages", "Offer systems"],
  },
  {
    title: "E-commerce UI/UX",
    summary: "Interfaces that feel as premium as the product.",
    body: "Premium storefront interfaces, responsive layouts and shopping experiences that hold up on every screen size.",
    includes: ["Responsive layouts", "Mobile-first", "PDP design", "Navigation"],
  },
  {
    title: "CRO & performance",
    summary: "Fewer reasons to leave, faster pages to stay on.",
    body: "Conversion optimisation, speed improvements and storefront usability: from app audits and script clean-up to clearer buy boxes.",
    includes: ["Speed audits", "Core Web Vitals", "Buy box", "Trust content"],
  },
  {
    title: "Technical SEO",
    summary: "The groundwork that gets a store found.",
    body: "Structured data, metadata, image optimisation and the technical improvements that help search engines and AI assistants understand your store.",
    includes: ["Schema", "Metadata", "Image optimisation", "llms.txt"],
  },
];

/* ------------------------------ Experience ------------------------------ */

export type Role = {
  company: string;
  title: string;
  /** Leave undefined until confirmed: no invented dates. */
  period?: string;
  summary: string;
};

export const experience: Role[] = [
  {
    company: "GoGrowth",
    title: "Shopify / E-commerce Development",
    period: undefined, // TODO(raj): add start date, e.g. "Nov 2025 – Present"
    summary:
      "Shopify development, offers and technical SEO for D2C brands.", // TODO(raj): name the brands if you like
  },
  {
    company: "EcomExperts",
    title: "Shopify Frontend Developer",
    period: undefined, // TODO(raj): add dates
    summary: "Shopify frontend development for e-commerce brands.",
  },
  {
    company: "Inweave Studios",
    title: "Shopify Developer",
    period: "Oct 2024 – Nov 2025",
    summary:
      "Built and maintained 20+ Shopify storefronts for international clients, including OMMI, Nord, Meraki Medicinal, Rip Tie Hair and Sticky Grippy.",
  },
  {
    company: "Mine Cart",
    title: "Frontend Developer",
    period: "Aug 2023 – Oct 2024",
    summary:
      "Led the team building NeetSupport from scratch: frontend, backend API integration, deployment and code quality.",
  },
  {
    company: "ImpactQA",
    title: "Quality Analyst (Intern)",
    period: "Oct 2022 – Jul 2023",
    summary: "Functional, automation and manual testing for ZipHQ.",
  },
];

/* ------------------------------ Testimonials ------------------------------ */

export type Testimonial = {
  headline: string;
  quote: string;
  name: string;
  role: string;
  /** Placeholders render with a visible "Placeholder" tag. Never ship invented quotes. */
  placeholder?: boolean;
};

// TODO(raj): add real, attributable client quotes you have permission to publish.
// While this list is empty, the section shows the measured results below instead.
export const testimonials: Testimonial[] = [];

/** Measured results, shown in the testimonials slot until real quotes exist. */
export type Proof = {
  figure: string;
  title: string;
  body: string;
  note?: string;
  slug: string;
};

export const proof: Proof[] = [
  {
    figure: "+72%",
    title: "Google organic revenue",
    body: "AED 38.6k to 66.5k, with organic orders up from 127 to 156, after a homepage, product page and cart rebuild and SEO across 1,000 products.",
    note: "25 Sep – 24 Oct vs 25 Oct – 25 Nov 2026",
    slug: "colorland-toys",
  },
  {
    figure: "60.2 → 6.4 MB",
    title: "Mobile product page weight",
    body: "Largest Contentful Paint down from 13.7 s to 8.5 s and layout shift from 0.3 to 0.02, alongside 43 delivered pieces of work.",
    note: "Mobile product page, before and after",
    slug: "thrillerrr",
  },
  {
    figure: "68",
    title: "Orders from ChatGPT this year",
    body: "AED 19,167 from 11,127 ChatGPT sessions on a store where I wrote a custom llms.txt and cleaned up the schema. Monthly ChatGPT orders went from 10 to 19.",
    note: "Year to date, to 25 Nov 2026",
    slug: "colorland-toys",
  },
  {
    figure: "576 / 576",
    title: "URLs with valid schema",
    body: "All 388 products and 92 collections optimised and 2,791 image alt texts written, plus a homepage, collection and product page redesign.",
    slug: "uwears",
  },
  {
    figure: "158 / 158",
    title: "URLs clean for SEO and AI search",
    body: "Alongside a product page rebuild, womenswear and winter launches, a Christmas theme and a wishlist.",
    slug: "laurel-and-stich",
  },
];

/* ------------------------------ FAQ ------------------------------ */

/** Plain answers for search and AI assistants. Shown on the contact page and marked up as FAQPage. */
export const faq = [
  {
    q: "Who is Raj Gupta?",
    a: "Raj Gupta is a Shopify developer based in India (Raxaul, Bihar) who builds custom Shopify storefronts, product pages, conversion improvements and technical SEO for D2C brands in India, the UAE and beyond.",
  },
  {
    q: "What does Raj Gupta do as a Shopify developer?",
    a: "Custom Shopify theme development in Liquid, reusable sections, product page (PDP) builds, cart and offer systems, storefront speed work, technical SEO and AI-search (AIO) work such as llms.txt and structured data.",
  },
  {
    q: "Which Shopify stores has Raj Gupta worked on?",
    a: "Colorland Toys, Thrillerrr, Uwears, Okhai, Haura, Naughty Rituals, Laurel & Stich, RCasa, Anything Vegan, Mimamsaa, GoodEats Nutrition, Tassel Tales, OMMI, StickyGrippy, Nord, THRIVE Cycling, Rip Tie Hair, Meraki Medicinal, The Lavish Goat and Honey Cloudz, among others.",
  },
  {
    q: "How do I contact Raj Gupta?",
    a: "Call +91 7256808114, email rajg8199@gmail.com, or use the project form on this site.",
  },
  {
    q: "Does Raj Gupta work with clients outside India?",
    a: "Yes. He works remotely from India (IST) and has built stores for brands in the UAE, Switzerland and the USA.",
  },
];

/* ------------------------------ Contact form ------------------------------ */

export const projectTypes = [
  "New Shopify store",
  "Theme customisation",
  "Custom sections",
  "Product page",
  "CRO & speed",
  "Technical SEO",
  "Something else",
];
export const budgets = ["Under ₹50k", "₹50k – ₹1.5L", "₹1.5L – ₹4L", "₹4L+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "1–3 months", "Flexible"];

/* ------------------------------ Navigation ------------------------------ */

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];
