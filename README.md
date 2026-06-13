# Raj Gupta — Portfolio v2

A premium, performance-first portfolio positioning Raj as a **Frontend Engineer & Shopify Plus Developer**. Built to make recruiters and agencies remember the name after one visit.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19, SSG)
- **TypeScript** + **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Framer Motion** (reveals, magnetic UI, count-ups, command menu)
- **Lenis** (smooth scroll, anchor-aware, reduced-motion safe)
- **React Three Fiber / three** (lazy, client-only hero particle field)

## Run

```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build
npm start        # serve the production build
```

## Architecture

```
app/
  layout.tsx            # fonts, metadata, SEO, JSON-LD, smooth scroll, global chrome
  page.tsx              # section composition
  work/[slug]/page.tsx  # SSG case-study pages (async params — Next 16)
  opengraph-image.tsx   # dynamic 1200×630 OG image
  icon.tsx · sitemap.ts · robots.ts · not-found.tsx
components/
  hero/        # boot sequence, particle field (R3F), hero, animated stats
  sections/    # work, arc (timeline), shopify (+before/after), skills, testimonials, contact
  layout/      # navbar, footer, reading progress
  command/     # ⌘K command menu (custom, no extra deps)
  ui/          # magnetic, reveal, section-heading
  providers/   # Lenis smooth scroll
lib/
  site.ts      # ⭐ single source of truth for ALL content
  utils.ts     # cn()
```

## Design system

- **Premium dark** — near-black warm surfaces, one signature accent (luminous lime `#c6f24e`), violet/cyan supports.
- **Type** — Geist (UI), Geist Mono (terminal/labels), Instrument Serif (editorial italic emphasis). Fluid `clamp()` scale.
- **Motion** — restraint over effects. Everything respects `prefers-reduced-motion`; the 3D + boot intro auto-disable for those users and for returning visitors (localStorage).

## ⚑ Before you ship — fill in real content

Everything lives in **`lib/site.ts`**. Search the repo for `⚑`:

1. **`site.url`** — final domain (used by metadata, OG, sitemap).
2. **`socials`** — real GitHub / LinkedIn / X URLs.
3. **Résumé** — drop `raj-gupta-resume.pdf` in `/public`.
4. **Projects** — add real **`liveUrl`** (live Shopify stores / deployed apps) and **`repoUrl`**. This is the #1 trust signal — the audit's biggest gap.
   - **Shopify stores** live in `lib/stores.ts` (8 real brands, already wired). Logos come from Google's favicon service; screenshots resolve via `storeImage()`:
     - **Best (production):** run `npm i -D playwright && npx playwright install chromium && npm run shots` to bake optimized local screenshots into `/public/stores/<slug>.jpg`, then set each store's `image: "/stores/<slug>.jpg"`. Fast, light, no rate limits.
     - **Default (zero-setup):** if no local image is set, a live **Microlink** screenshot (~350KB JPEG) is fetched at runtime. Real images out of the box; just mind Microlink's free-tier rate limit under heavy traffic.
     - Both degrade to an on-brand gradient + logo if an image ever fails — the cards never look broken.
5. **Before/After numbers** — `components/sections/before-after.tsx` ships representative defaults; replace with a real Lighthouse audit.
6. **Testimonials** — replace placeholders with real, attributable quotes you're allowed to publish.
7. **Project screenshots** — case-study pages have a `⚑ screenshot` band ready for real imagery (use `next/image`).

## Deploy (Vercel)

```bash
npm i -g vercel && vercel        # preview
vercel --prod                    # production
```

Or push to GitHub and import at vercel.com — zero config. Set the production domain, then update `site.url`.

## Performance notes

- 3D hero is `dynamic(… { ssr: false })` and only mounts after the boot sequence — no WebGL cost on first paint or for reduced-motion users.
- All pages are static (SSG); project pages prerender via `generateStaticParams`.
- Tune particle `count` in `components/hero/particle-field.tsx` if targeting low-end devices.
# Raj-Porfolio-
