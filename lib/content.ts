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
  location: "India",
  locationLong: "Raxaul, Bihar, India",
  timezone: "Asia/Kolkata",
  tzLabel: "IST",
  available: true,
  availability: "Available for new projects",
  url: "https://raj-portfolio-v2-ten.vercel.app", // TODO(raj): swap for your custom domain
  portrait: "", // TODO(raj): add /public/raj-portrait.jpg and set "/raj-portrait.jpg"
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
  "Uwears",
  "Haura",
  "Naughty Rituals",
  "Laurel & Stich",
  "Anything Vegan",
  "Thrillerrr",
  "Mimamsaa",
  "OMMI",
  "Nord",
  "Meraki Medicinal",
  "Rip Tie Hair",
  "Sticky Grippy",
  "Norse Organics",
  "The Lavish Goat",
];

/* ------------------------------ Projects ------------------------------ */

export type Project = {
  slug: string;
  name: string;
  url?: string;
  category: string;
  summary: string;
  tags: string[];
  /** Case-study copy. Drafted from my own work folders; review before publishing. */
  overview: string;
  challenge: string;
  contribution: string[];
  approach: string;
  outcome: string;
  tone: "canvas" | "pine" | "sage" | "slate";
};

export const projects: Project[] = [
  {
    slug: "uwears",
    name: "Uwears",
    url: "https://www.uwears.store/",
    category: "Uniforms & workwear",
    summary: "Scrubs, chef coats and work uniforms for teams across India.",
    tags: ["Shopify development", "Technical SEO", "Structured data"],
    overview:
      "Uwears sells scrub suits, chef coats and work uniforms to hospitals, hotels and restaurants across India. The catalogue is broad, sizing matters, and much of the traffic arrives from search.",
    challenge:
      "A large, multi-industry catalogue had to stay easy to browse while the store's technical SEO (article schema, AI-crawler guidance, footer contact details) needed to be correct without disturbing a live theme.",
    contribution: [
      "Ongoing theme development on the live storefront",
      "Fixed article structured data on blog posts",
      "Added and corrected an llms.txt for AI crawlers",
      "Reworked footer contact information",
      "Monthly SEO reporting and blog publishing",
    ],
    approach:
      "Every change was backed up first and shipped to the live theme in small, reversible steps, validated against Google's structured-data tooling before and after.",
    outcome:
      "Live and maintained. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "haura",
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
    tone: "sage",
  },
  {
    slug: "naughty-rituals",
    name: "Naughty Rituals",
    url: "https://naughtyrituals.com/",
    category: "Lingerie · India",
    summary: "A lingerie label built on feeling confident in your own skin.",
    tags: ["Product page", "Technical SEO", "Campaign banners"],
    overview:
      "Naughty Rituals is an Indian lingerie brand with an editorial, romantic visual identity and a strong campaign calendar.",
    challenge:
      "Campaign-heavy merchandising had to coexist with clean product pages and a sound technical SEO base: schema, sitelinks and a regular blog.",
    contribution: [
      "Product page improvements",
      "Campaign banner builds",
      "Structured data fixes",
      "Sitelink and SEO work, with monthly reporting",
      "Blog publishing",
    ],
    approach:
      "Campaign pieces were built as reusable sections so new drops could launch without new code each time.",
    outcome: "Live on naughtyrituals.com. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "laurel-and-stich",
    name: "Laurel & Stich",
    url: "https://laurelandstich.com/",
    category: "Womenswear · India",
    summary: "Considered womenswear, scarves and accessories with a quiet, heritage feel.",
    tags: ["Product page", "Seasonal campaigns", "Technical SEO"],
    overview:
      "Laurel & Stich sells womenswear, scarves and accessories with a heritage-inspired, editorial look.",
    challenge:
      "Seasonal offers (such as the Christmas campaign) needed to feel native to an elegant brand, while product pages and policies stayed clear and trustworthy.",
    contribution: [
      "Product page visual improvements",
      "Christmas campaign build and offer presentation",
      "Policy page updates",
      "SEO work and monthly reporting",
    ],
    approach:
      "Every live change went through a theme backup first, with campaign styling held to the brand's typography and palette.",
    outcome: "Live on laurelandstich.com. I haven't published performance figures for this project.",
    tone: "sage",
  },
  {
    slug: "anything-vegan",
    name: "Anything Vegan",
    url: "https://anythingvegan.ae/",
    category: "Pet food · UAE",
    summary: "The UAE's plant-based pet food distributor.",
    tags: ["Product page", "Stock management", "Content"],
    overview:
      "Anything Vegan is a UAE distributor of AAFCO-approved, plant-based pet food, delivering across the Emirates.",
    challenge:
      "Pet owners need reassurance before switching food. The product page had to answer those questions, and out-of-stock items had to stop costing sales.",
    contribution: [
      "Product page revamp",
      "Out-of-stock handling across the catalogue",
      "Blog publishing",
    ],
    approach:
      "The product page work was checked against a full PDP checklist (gallery, variants, add to cart, trust content) before launch.",
    outcome: "Live on anythingvegan.ae. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "thrillerrr",
    name: "Thrillerrr",
    url: "https://www.thrillerrr.in/",
    category: "Intimate wellness · India",
    summary: "A playful, discreet intimate-wellness brand for India.",
    tags: ["Offers & banners", "Speed", "Product page trust"],
    overview:
      "Thrillerrr is an Indian intimate-wellness brand with a bold, playful identity and a busy promotions calendar.",
    challenge:
      "Frequent offers (Buy 1 Get 1, birthday and festive sales) had to launch quickly and cleanly, while the store stayed fast and the product pages reassured shoppers on discretion and delivery.",
    contribution: [
      "Buy 1 Get 1 and seasonal offer banners",
      "Hourly sale timer section",
      "Delivery and trust content on the product page",
      "Storefront speed work",
      "WhatsApp integration and an llms.txt for AI crawlers",
      "Collection builds, price updates and catalogue clean-up",
    ],
    approach:
      "Offers were built as configurable sections and timers so the team could schedule campaigns themselves, and each one was QA'd end to end through checkout.",
    outcome: "Live on thrillerrr.in. I haven't published performance figures for this project.",
    tone: "sage",
  },
  {
    slug: "mimamsaa",
    name: "Mimamsaa",
    url: "https://mimamsaa.com/",
    category: "Fashion · India",
    summary: "Thoughtful design and timeless style, rooted in Indian craft.",
    tags: ["Technical SEO", "AI search", "Content"],
    overview:
      "Mimamsaa is an Indian fashion label with a minimal, gallery-like storefront and craft-led campaigns.",
    challenge:
      "A quiet, image-led storefront has little text for search engines and AI assistants to read. It needed structure without cluttering the design.",
    contribution: [
      "SEO work for search and AI answer engines",
      "Structured content that leaves the minimal design untouched",
    ],
    approach:
      "Search context was added through metadata and structured data rather than visible copy, so the storefront stays visually unchanged.",
    outcome: "Live on mimamsaa.com. I haven't published performance figures for this project.",
    tone: "canvas",
  },
  {
    slug: "ommi",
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

// TODO(raj): replace with real, attributable client feedback you have permission to publish.
export const testimonials: Testimonial[] = [
  {
    headline: "Client headline goes here.",
    quote:
      "Replace this card with a real quote from a client you've worked with. Keep it word for word and get their permission to publish it.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
  },
  {
    headline: "A second verified quote.",
    quote:
      "Placeholder text. Edit lib/content.ts: set the headline, the quote, the client's name and role, then remove the placeholder flag.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
  },
  {
    headline: "A third client's words.",
    quote:
      "Placeholder text. Short, specific quotes about how you worked together read better than long general praise.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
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
