# Raj Gupta: Portfolio

Editorial portfolio for Raj Gupta, Shopify Frontend Developer & E-commerce Specialist.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19, static generation)
- **TypeScript**, **custom CSS** (global tokens in `app/globals.css` + CSS modules per component; no Tailwind)
- **Framer Motion** (reel scroll-expansion, page transitions, mobile menu), **Lenis** (smooth scroll), **Lucide** icons
- Fonts via `next/font`: Familjen Grotesk (display), Instrument Sans (body), Krona One (labels)

## Run

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Editing content

Everything lives in **`lib/content.ts`**. Search for `TODO(raj)`:

- `site.portrait`: add `/public/raj-portrait.jpg` and set the path (a placeholder shows until then)
- `site.socials.linkedin`: LinkedIn link stays hidden until set
- `experience`: GoGrowth and EcomExperts dates
- `testimonials`: currently placeholders tagged "Placeholder"; replace with real, attributable quotes
- `projects`: case-study copy was drafted from work folders; review each one

Project screenshots live in `public/work/<slug>/` (`desktop.jpg`, `desktop-2.jpg`, `mobile.jpg`), captured from the live stores in December 2026.

## Contact form

`/api/contact` validates server-side, has a honeypot, and delivers to ONE destination via env vars:

| Variable | Purpose |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | POST the enquiry as JSON (Formspree, Make, Zapier, Slack…) |
| `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ `CONTACT_FROM_EMAIL`) | Email via Resend |

With nothing set, the form shows a "not connected yet" message and the email fallback.

## Motion

- `components/motion/motion-root.tsx`: Lenis, reveal-on-scroll (`data-rv="up|fade|media|scale"`, `.split` headings), and section tones (`data-tone="canvas|pine|sage|cream"` recolours the page as sections cross the viewport centre)
- `components/motion/intro.tsx`: first-visit entrance (once per session)
- All motion respects `prefers-reduced-motion`.
