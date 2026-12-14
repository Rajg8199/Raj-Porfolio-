import type { Metadata } from "next";
import { about, site } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { Portrait } from "@/components/ui/portrait";
import { Badge } from "@/components/ui/badge";
import { Btn } from "@/components/ui/btn";
import { Experience } from "@/components/home/experience";
import { Services } from "@/components/home/services";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Raj Gupta is a Shopify developer in India. From QA to frontend to Shopify: background, specialities and experience.",
  alternates: { canonical: "/about" },
};

const toolkit = [
  { group: "Shopify", items: ["Liquid", "Online Store 2.0", "Theme sections & blocks", "Metafields & metaobjects", "Shopify CLI", "Admin GraphQL"] },
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Responsive UI"] },
  { group: "Growth", items: ["Product page builds", "Offer & banner systems", "Speed audits", "Structured data", "llms.txt", "Replo & Instant"] },
  { group: "Workflow", items: ["Git & GitHub", "Theme backups before every change", "QA checklists", "Chrome DevTools"] },
];

export default function AboutPage() {
  return (
    <>
      <section className={`wrap ${s.hero}`} data-tone="canvas">
        <p className="eyebrow" data-rv="fade">
          About
        </p>
        <Split as="h1" className={s.title} lines={["Hey, I'm Raj.", { text: "I build Shopify stores.", className: s.accent }]} delay={80} />
      </section>

      <section className={`wrap ${s.intro}`} data-tone="canvas">
        <div className={s.media}>
          <div data-rv="media">
            <Portrait priority />
          </div>
          <Badge className={s.badge} />
        </div>
        <div className={s.copy}>
          {about.long.map((para, i) => (
            <p key={i} className={i === 0 ? s.first : undefined} data-rv="up" style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}>
              {para}
            </p>
          ))}
          <ul className={s.facts} data-rv="up">
            {about.stats.map((st) => (
              <li key={st.label}>
                <span className="eyebrow">{st.label}</span>
                <span className={s.factVal}>{st.value}</span>
                <span className="muted">{st.note}</span>
              </li>
            ))}
          </ul>
          <div className={s.actions} data-rv="up">
            <Btn href="/#work">See selected work</Btn>
            {site.socials.github && (
              <Btn href={site.socials.github} external variant="ghost">
                GitHub
              </Btn>
            )}
            {site.socials.linkedin && (
              <Btn href={site.socials.linkedin} external variant="ghost">
                LinkedIn
              </Btn>
            )}
          </div>
        </div>
      </section>

      <section className={`sec ${s.toolkit}`} data-tone="pine" aria-labelledby="tk-h">
        <div className="wrap">
          <div className="sec-head">
            <Split as="h2" id="tk-h" className="h2" lines={["Toolkit"]} />
          </div>
          <div className={s.tkGrid}>
            {toolkit.map((t, i) => (
              <div key={t.group} className={s.tk} data-rv="up" style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}>
                <h3 className="h3">{t.group}</h3>
                <ul>
                  {t.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Experience id="about-experience" />
      <Services />
    </>
  );
}
