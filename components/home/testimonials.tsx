"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Split } from "@/components/ui/split";
import s from "./testimonials.module.css";

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 20 : 1;
    setActive(Math.round(el.scrollLeft / w));
  }, []);

  useEffect(() => {
    const el = track.current;
    el?.addEventListener("scroll", onScroll, { passive: true });
    return () => el?.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  if (!testimonials.length) return null;

  return (
    <section className={`sec ${s.sec}`} id="kind-words" data-tone="cream" aria-labelledby="tm-h">
      <div className="wrap">
        <div className="sec-head">
          <Split as="h2" id="tm-h" className="h2" lines={["Kind words"]} />
          <div className={s.ctrls} data-rv="fade">
            <button className={s.arrow} onClick={() => go(-1)} aria-label="Previous testimonial" disabled={active === 0}>
              <ArrowLeft size={16} strokeWidth={1.6} />
            </button>
            <button className={s.arrow} onClick={() => go(1)} aria-label="Next testimonial" disabled={active >= testimonials.length - 1}>
              <ArrowRight size={16} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      <ul className={s.track} ref={track} tabIndex={0} aria-label="Testimonials" data-lenis-prevent-wheel>
        {testimonials.map((t, i) => (
          <li key={i} className={s.card} data-rv="up" style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}>
            <div className={s.top}>
              <svg className={s.q} viewBox="0 0 36 28" aria-hidden="true">
                <path d="M0 28V16.6C0 7.4 4.6 1.8 13.8 0l1.6 4.2C10.4 5.8 8 9 7.8 13.4H14V28H0Zm21.6 0V16.6C21.6 7.4 26.2 1.8 35.4 0L37 4.2c-5 1.6-7.4 4.8-7.6 9.2h6.2V28h-14Z" fill="currentColor" />
              </svg>
              {t.placeholder && <span className={s.ph}>Placeholder</span>}
            </div>
            <h3 className={s.head}>{t.headline}</h3>
            <blockquote className={s.quote}>
              <p>{t.quote}</p>
            </blockquote>
            <div className={s.who}>
              <span className={s.avatar} aria-hidden="true">
                {t.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <span>
                <span className={s.name}>{t.name}</span>
                <span className="eyebrow">{t.role}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="wrap">
        <div className={s.dots} aria-hidden="true">
          {testimonials.map((_, i) => (
            <span key={i} className={i === active ? s.dotOn : s.dot} />
          ))}
        </div>
      </div>
    </section>
  );
}
