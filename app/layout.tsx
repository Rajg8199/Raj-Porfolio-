import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/content";
import { Nav } from "@/components/layout/nav";
import { ContactFooter } from "@/components/layout/contact-footer";
import { MotionRoot } from "@/components/motion/motion-root";
import { Intro, introScript } from "@/components/motion/intro";
import { Cursor } from "@/components/motion/cursor";
import { FormDialog } from "@/components/contact/form-dialog";

// Fonts are bundled (app/fonts, OFL licence) so builds never depend on fetching Google Fonts.
const display = localFont({ src: "./fonts/familjen-grotesk.woff2", variable: "--font-display", weight: "400 700", display: "swap" });
const body = localFont({ src: "./fonts/instrument-sans.woff2", variable: "--font-body", weight: "400 700", display: "swap" });
const label = localFont({ src: "./fonts/krona-one.woff2", variable: "--font-label", weight: "400", display: "swap" });

const title = `${site.name} – Shopify Developer in India | Shopify Expert for D2C Brands`;
const description =
  "Raj Gupta is a Shopify developer in India building custom Shopify storefronts, product pages, CRO and technical SEO for D2C brands. Call +91 7256808114 or email rajg8199@gmail.com.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}, Shopify Developer` },
  description,
  applicationName: `${site.name}, Shopify Developer`,
  keywords: [
    "Raj Gupta",
    "Raj Gupta Shopify developer",
    "Shopify developer",
    "Shopify developer India",
    "Shopify expert India",
    "freelance Shopify developer",
    "Shopify Liquid developer",
    "Shopify theme development",
    "Shopify CRO",
    "Shopify SEO",
    "7256808114",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: site.url,
    siteName: `${site.name}, Shopify Developer`,
    title,
    description,
    images: [{ url: "/raj-portrait.jpg", width: 1254, height: 1254, alt: "Raj Gupta, Shopify developer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/raj-portrait.jpg"] },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true, email: true },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#ece5d3",
  colorScheme: "light",
};

const personId = `${site.url}/#raj-gupta`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      alternateName: ["Raj Gupta Shopify Developer", "Rajg8199"],
      jobTitle: "Shopify Developer",
      description: "Shopify frontend developer and e-commerce specialist in India.",
      email: `mailto:${site.email}`,
      telephone: "+917256808114",
      url: site.url,
      image: `${site.url}/raj-portrait.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Raxaul", addressRegion: "Bihar", addressCountry: "IN" },
      nationality: { "@type": "Country", name: "India" },
      sameAs: [site.socials.github, site.socials.linkedin].filter(Boolean),
      knowsAbout: ["Shopify", "Shopify Liquid", "Shopify theme development", "E-commerce", "Conversion rate optimisation", "Technical SEO", "AI search optimisation", "JavaScript"],
      hasOccupation: { "@type": "Occupation", name: "Shopify Developer", occupationLocation: { "@type": "Country", name: "India" } },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name}, Shopify Developer`,
      url: site.url,
      image: `${site.url}/raj-portrait.jpg`,
      telephone: "+917256808114",
      email: site.email,
      founder: { "@id": personId },
      address: { "@type": "PostalAddress", addressLocality: "Raxaul", addressRegion: "Bihar", addressCountry: "IN" },
      areaServed: ["IN", "AE", "Worldwide"],
      serviceType: ["Shopify development", "Shopify theme customisation", "Shopify product page design", "Shopify CRO", "Shopify technical SEO"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name}, Shopify Developer`,
      inLanguage: "en-IN",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: title,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${site.url}/#website` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-tone="canvas" className={`${display.variable} ${body.variable} ${label.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Intro />
        <Nav />
        <main id="main">{children}</main>
        <ContactFooter />
        <FormDialog />
        <Cursor />
        <MotionRoot />
      </body>
    </html>
  );
}
