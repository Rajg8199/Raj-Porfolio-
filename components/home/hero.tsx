import { hero, site } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { Btn } from "@/components/ui/btn";
import { OpenFormBtn } from "@/components/contact/open-form";
import { Clock } from "@/components/ui/clock";
import s from "./hero.module.css";

export function Hero() {
  return (
    <header className={s.hero} id="top" data-tone="canvas">
      <div className="wrap">
        <Split
          as="h1"
          className={`${s.title} hero-split`}
          lines={[hero.lineOne, { text: hero.lineTwo, className: s.accent }]}
          step={55}
          delay={120}
        />
        <div className={s.row}>
          <p className={s.sub} data-rv="up" style={{ "--rd": "500ms" } as React.CSSProperties}>
            {hero.sub}
          </p>
          <div className={s.side} data-rv="up" style={{ "--rd": "650ms" } as React.CSSProperties}>
            <div className={s.meta}>
              {site.available && (
                <span className="avail">
                  <span className="avail-dot" aria-hidden="true" />
                  {site.availability}
                </span>
              )}
              <span className={s.loc}>
                Based in {site.location} · <Clock /> {site.tzLabel}
              </span>
            </div>
            <div className={s.ctas}>
              <Btn href="/#work" icon="down">
                Explore my work
              </Btn>
              <OpenFormBtn variant="ghost">Let&apos;s connect</OpenFormBtn>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
