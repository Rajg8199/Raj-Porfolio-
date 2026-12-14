import type { Metadata } from "next";
import { faq, site } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { ProjectForm } from "@/components/contact/project-form";
import { Clock } from "@/components/ui/clock";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Raj Gupta, Shopify developer in India: call +91 7256808114 or email rajg8199@gmail.com to start a Shopify store, product page, CRO or SEO project.",
  alternates: { canonical: "/contact" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <section className={`wrap ${s.page}`} data-tone="canvas">
        <div className={s.aside}>
          <p className="eyebrow" data-rv="fade">
            Contact
          </p>
          <Split
            as="h1"
            className={s.title}
            lines={[
              "Let's build",
              { text: "something good.", className: s.accent },
            ]}
            delay={80}
          />
          <p
            className={s.lead}
            data-rv="up"
            style={{ "--rd": "200ms" } as React.CSSProperties}
          >
            Tell me a little about your store and what you&apos;d like to
            change. I read every enquiry myself.
          </p>
          <dl
            className={s.info}
            data-rv="up"
            style={{ "--rd": "300ms" } as React.CSSProperties}
          >
            <div>
              <dt className="eyebrow">Phone</dt>
              <dd>
                <a className="ulink" href={site.phoneHref}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Email</dt>
              <dd>
                <a className="ulink" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            {site.socials.linkedin && (
              <div>
                <dt className="eyebrow">LinkedIn</dt>
                <dd>
                  <a
                    className="ulink"
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View profile ↗
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">GitHub</dt>
              <dd>
                <a
                  className="ulink"
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.socials.github.replace("https://", "")} ↗
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Local time</dt>
              <dd>
                {site.location} · <Clock /> {site.tzLabel}
              </dd>
            </div>
            {site.available && (
              <div>
                <dt className="eyebrow">Status</dt>
                <dd>
                  <span className="avail">
                    <span className="avail-dot" aria-hidden="true" />
                    {site.availability}
                  </span>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div
          className={s.formCard}
          data-rv="up"
          style={{ "--rd": "200ms" } as React.CSSProperties}
        >
          <ProjectForm idPrefix="cp" />
        </div>
      </section>

      <section
        className={`wrap ${s.faq}`}
        data-tone="canvas"
        aria-labelledby="faq-h"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <h2 id="faq-h" className="h3" data-rv="up">
          Questions people ask
        </h2>
        <div className={s.faqList}>
          {faq.map((f) => (
            <details key={f.q} className={s.faqItem} data-rv="up">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
