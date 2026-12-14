"use client";

import { useState } from "react";
import { services } from "@/lib/content";
import { Split } from "@/components/ui/split";
import s from "./services.module.css";

export function Services() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="sec" id="services" data-tone="sage" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="sec-head">
          <Split as="h2" id="svc-h" className="h2" lines={["Services"]} />
          <span className="count" data-rv="fade">
            ({String(services.length).padStart(2, "0")})
          </span>
        </div>
        <div className={s.list}>
          {services.map((sv, i) => {
            const isOpen = open === i;
            return (
              <div key={sv.title} className={s.item} data-open={isOpen} data-rv="up" style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}>
                <button
                  className={s.btn}
                  aria-expanded={isOpen}
                  aria-controls={`svc-${i}`}
                  id={`svc-b-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.title}>{sv.title}</span>
                  <span className={s.sum}>{sv.summary}</span>
                  <span className={s.plus} aria-hidden="true" />
                </button>
                <div className={s.panel} id={`svc-${i}`} role="region" aria-labelledby={`svc-b-${i}`}>
                  <div>
                    <div className={s.inner}>
                      <p>{sv.body}</p>
                      <ul className="chips" aria-label="Includes">
                        {sv.includes.map((inc) => (
                          <li key={inc} className="chip">
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
