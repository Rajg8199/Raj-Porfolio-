import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Sans, Krona_One } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { Nav } from "@/components/layout/nav";
import { ContactFooter } from "@/components/layout/contact-footer";
import { MotionRoot } from "@/components/motion/motion-root";
import { Intro, introScript } from "@/components/motion/intro";
import { Cursor } from "@/components/motion/cursor";
import { FormDialog } from "@/components/contact/form-dialog";

const display = Familjen_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const label = Krona_One({ variable: "--font-label", subsets: ["latin"], weight: "400", display: "swap" });

const title = `${site.name}: ${site.roleLong}`;
const description =
  "Raj Gupta is a Shopify developer in India building custom storefronts, product pages, CRO and technical SEO for D2C brands.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: ["Shopify developer", "Shopify Liquid", "Shopify theme development", "Shopify CRO", "Shopify SEO", "Raj Gupta", "India"],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: { type: "website", locale: "en_IN", url: site.url, siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ece5d3",
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.roleLong,
  email: `mailto:${site.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Raxaul", addressRegion: "Bihar", addressCountry: "IN" },
  sameAs: [site.socials.github, site.socials.linkedin].filter(Boolean),
  knowsAbout: ["Shopify", "Liquid", "E-commerce", "Conversion rate optimisation", "Technical SEO", "JavaScript"],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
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
