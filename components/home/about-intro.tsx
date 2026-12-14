import { about, site } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { Btn } from "@/components/ui/btn";
import { Portrait } from "@/components/ui/portrait";
import { Badge } from "@/components/ui/badge";
import s from "./about-intro.module.css";

export function AboutIntro() {
  return (
    <section className={`sec ${s.about}`} id="about" data-tone="pine" aria-labelledby="about-h">
      <div className="wrap">
        <div className="sec-head">
          <Split as="h2" id="about-h" className="h2" lines={[about.heading]} />
        </div>

        <div className={s.grid}>
          <div className={s.media}>
            <div data-rv="media">
              <Portrait />
            </div>
            <Badge className={s.badge} />
          </div>

          <div className={s.copy}>
            <p className={s.lead} data-rv="up" style={{ "--rd": "120ms" } as React.CSSProperties}>
              {about.lead}
            </p>

            <ul className={s.stats}>
              {about.stats.map((st, i) => (
                <li key={st.label} className={s.stat} data-rv="up" style={{ "--rd": `${200 + i * 90}ms` } as React.CSSProperties}>
                  <span className="eyebrow">{st.label}</span>
                  <span className={s.value}>{st.value}</span>
                  <span className={s.note}>{st.note}</span>
                </li>
              ))}
            </ul>

            <div className={s.spec} data-rv="up" style={{ "--rd": "420ms" } as React.CSSProperties}>
              <span className="eyebrow">What I specialise in</span>
              <ul className="chips">
                {about.specialties.map((sp) => (
                  <li key={sp} className="chip">
                    {sp}
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.actions} data-rv="up" style={{ "--rd": "500ms" } as React.CSSProperties}>
              <Btn href="/about" variant="light">
                More about me
              </Btn>
              <span className={s.where}>
                <span className={s.dot} aria-hidden="true" /> {site.locationLong}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
