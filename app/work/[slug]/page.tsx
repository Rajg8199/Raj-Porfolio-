import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectImage, projects } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { Btn } from "@/components/ui/btn";
import s from "./case.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.category}`,
    description: `${p.summary} Shopify work by Raj Gupta.`,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { images: [{ url: projectImage(p.slug), width: 2160, height: 1350, alt: `${p.name} storefront` }] },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const host = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : null;

  return (
    <article className={s.page}>
      <header className={`wrap ${s.head}`} data-tone="canvas">
        <Link href="/#work" className={s.back} data-rv="fade">
          ← All work
        </Link>
        <p className="eyebrow" data-rv="fade">
          {p.category}
        </p>
        <Split as="h1" className={s.title} lines={[p.name]} step={70} delay={80} />
        <p className={s.lead} data-rv="up" style={{ "--rd": "250ms" } as CSSProperties}>
          {p.summary}
        </p>

        <dl className={s.meta} data-rv="up" style={{ "--rd": "350ms" } as CSSProperties}>
          <div>
            <dt className="eyebrow">Role</dt>
            <dd>Shopify development</dd>
          </div>
          <div>
            <dt className="eyebrow">Services</dt>
            <dd>{p.tags.join(", ")}</dd>
          </div>
          <div>
            <dt className="eyebrow">Platform</dt>
            <dd>Shopify</dd>
          </div>
          <div>
            <dt className="eyebrow">Live site</dt>
            <dd>
              {p.url ? (
                <a className="ulink" href={p.url} target="_blank" rel="noopener noreferrer">
                  {host} ↗
                </a>
              ) : (
                "Not public"
              )}
            </dd>
          </div>
        </dl>
      </header>

      <div className={s.heroMedia} data-rv="media">
        <Image src={projectImage(p.slug)} alt={`${p.name} homepage on desktop`} fill priority sizes="100vw" className={s.cover} />
      </div>

      <section className={`wrap ${s.body}`} data-tone="canvas">
        <div className={s.block} data-rv="up">
          <h2 className="eyebrow">Overview</h2>
          <p className={s.big}>{p.overview}</p>
        </div>
        {p.challenge && (
          <div className={s.block} data-rv="up">
            <h2 className="eyebrow">The challenge</h2>
            <p>{p.challenge}</p>
          </div>
        )}
        <div className={s.block} data-rv="up">
          <h2 className="eyebrow">My contribution</h2>
          <ul className={s.list}>
            {p.contribution.map((c, i) => (
              <li key={c}>
                <span className={s.n}>{String(i + 1).padStart(2, "0")}</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        {p.approach && (
          <div className={s.block} data-rv="up">
            <h2 className="eyebrow">Development approach</h2>
            <p>{p.approach}</p>
          </div>
        )}
      </section>

      <section className={`${s.shots}`} data-tone="sage" aria-label="Screenshots">
        <div className={`wrap ${s.shotGrid}`}>
          <figure className={s.desk} data-rv="media">
            <div className={s.browser}>
              <span />
              <span />
              <span />
              <em>{host}</em>
            </div>
            <div className={s.deskImg}>
              <Image src={projectImage(p.slug, "desktop-2")} alt={`${p.name}: further down the homepage`} fill sizes="(max-width: 900px) 92vw, 840px" className={s.cover} />
            </div>
            <figcaption>Desktop, below the fold</figcaption>
          </figure>
          <figure className={s.phone} data-rv="media" style={{ "--rd": "150ms" } as CSSProperties}>
            <div className={s.phoneImg}>
              <Image src={projectImage(p.slug, "mobile")} alt={`${p.name} homepage on mobile`} fill sizes="(max-width: 900px) 60vw, 320px" className={s.cover} />
            </div>
            <figcaption>Mobile</figcaption>
          </figure>
        </div>
        <p className={`wrap ${s.note}`}>Screenshots of the live storefront, captured December 2026.</p>
      </section>

      {p.results && p.results.length > 0 && (
        <section className={`wrap ${s.results}`} data-tone="canvas" aria-labelledby="results-title">
          <h2 id="results-title" className="eyebrow" data-rv="up">
            Results
          </h2>
          <ul className={s.resultGrid} style={{ "--n": Math.min(p.results.length, 4) } as CSSProperties}>
            {p.results.map((r) => (
              <li key={r.label} className={s.result} data-rv="up">
                <span className={s.resultValue}>{r.value}</span>
                <span className={s.resultLabel}>{r.label}</span>
                {r.note && <span className={s.resultNote}>{r.note}</span>}
              </li>
            ))}
          </ul>
          {p.resultsNote && (
            <p className={s.resultsSource} data-rv="up">
              {p.resultsNote}
            </p>
          )}
        </section>
      )}

      <section className={`wrap ${s.outcome}`} data-tone="canvas">
        <div data-rv="up">
          <h2 className="eyebrow">Outcome</h2>
          <p className={s.big}>{p.outcome}</p>
        </div>
        <div className={s.outcomeCta} data-rv="up">
          {p.url && (
            <Btn href={p.url} external>
              Visit the live store
            </Btn>
          )}
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className={s.next} data-tone="pine" data-cursor="Next">
        <span className="wrap">
          <span className="eyebrow">Next project</span>
          <span className={s.nextName}>{next.name}</span>
          <span className={s.nextCat}>{next.category}</span>
        </span>
      </Link>
    </article>
  );
}
