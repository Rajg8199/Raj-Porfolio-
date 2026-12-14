import Image from "next/image";
import Link from "next/link";
import { projectImage, projects } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { WorkWash } from "./work-wash";
import s from "./work.module.css";

export function Work() {
  return (
    <section className="sec" id="work" data-tone="canvas" aria-labelledby="work-h">
      <div className="wrap">
        <div className="sec-head">
          <Split as="h2" id="work-h" className="h2" lines={["Selected work"]} />
          <span className="count" data-rv="fade">
            ({String(projects.length).padStart(2, "0")})
          </span>
        </div>

        <ul className={s.grid} data-wash-grid>
          {projects.map((p, i) => (
            <li key={p.slug} className={s.card} data-wash={p.wash} data-rv="up" style={{ "--rd": `${(i % 2) * 110}ms` } as React.CSSProperties}>
              <Link
                href={`/work/${p.slug}`}
                className={s.media}
                data-cursor="View"
                aria-label={`${p.name} case study`}
                style={{ "--tint": p.wash ?? "var(--pine-deep)" } as React.CSSProperties}
              >
                <span className={s.browser} aria-hidden="true">
                  <span className={s.chrome}>
                    <i />
                    <i />
                    <i />
                    <span className={s.urlbar}>{p.url ? new URL(p.url).host.replace(/^www\./, "") : p.name}</span>
                  </span>
                  <span className={s.screen}>
                    <Image src={projectImage(p.slug)} alt="" fill sizes="(max-width: 760px) 80vw, 520px" className={s.img} />
                  </span>
                </span>
                <span className={s.phone} aria-hidden="true">
                  <Image src={projectImage(p.slug, "mobile")} alt="" fill sizes="(max-width: 760px) 22vw, 140px" className={s.img} />
                </span>
                <span className={s.hover} aria-hidden="true">
                  <span className="eyebrow">{p.category}</span>
                  <span className={s.view}>View case study</span>
                </span>
              </Link>
              <div className={s.body}>
                <div className={s.top}>
                  <h3 className="h3">
                    <Link href={`/work/${p.slug}`} className={s.title}>
                      {p.name}
                    </Link>
                  </h3>
                  {p.url && (
                    <a className={s.live} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name} (opens in a new tab)`}>
                      Live site
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </a>
                  )}
                </div>
                <p className={s.sum}>{p.summary}</p>
                {p.results?.[0] && (
                  <p className={s.stat}>
                    <strong>{p.results[0].value}</strong> {p.results[0].label}
                  </p>
                )}
                <ul className="chips">
                  {p.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <WorkWash />
    </section>
  );
}
