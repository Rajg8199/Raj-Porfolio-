"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projectImage, projects } from "@/lib/content";
import s from "./reel.module.css";

/**
 * Work reel: a media card that starts inset in the content column and
 * opens out towards the viewport edges as you scroll into it, while
 * real storefront screenshots crossfade inside.
 */
export function Reel() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  // 0 → card inset to the content column; 1 → full frame
  const clip = useTransform(scrollYProgress, (v) => {
    const t = 1 - Math.min(1, Math.max(0, v));
    return `inset(0 calc(${(26 * t).toFixed(2)}% + var(--gutter) * ${t.toFixed(3)}) 0 calc(var(--gutter) * ${t.toFixed(3)}) round var(--radius))`;
  });
  const t = useTransform(scrollYProgress, (v) => (1 - Math.min(1, Math.max(0, v))).toFixed(3));
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "0%"]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % projects.length), 2600);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const p = projects[i];

  return (
    <section ref={ref} className={s.reel} aria-label="Reel of recent work" data-tone="canvas">
      <motion.div className={s.frame} style={reduce ? undefined : ({ clipPath: clip, "--t": t } as never)}>
        <Link
          href={`/work/${p.slug}`}
          className={s.link}
          data-cursor="View"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {projects.map((pr, idx) => (
            <motion.div key={pr.slug} className={s.slide} style={{ y: reduce ? 0 : imgY }} aria-hidden={idx !== i}>
              <Image
                src={projectImage(pr.slug)}
                alt={`${pr.name} storefront homepage`}
                fill
                sizes="(max-width: 900px) 100vw, 1400px"
                priority={idx === 0}
                className={`${s.img} ${idx === i ? s.on : ""}`}
              />
            </motion.div>
          ))}
          <span className={s.shade} aria-hidden="true" />
          <span className={s.badge}>
            <span className={s.rec} aria-hidden="true" />
            Recent work
          </span>
          <span className={s.caption}>
            <span className={s.count}>
              {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <span className={s.name} key={p.slug}>
              {p.name}
            </span>
            <span className={s.cat}>{p.category}</span>
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
