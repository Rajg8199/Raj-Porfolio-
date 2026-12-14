"use client";

import { useEffect, useState } from "react";
import { Mark } from "@/components/ui/mark";
import s from "./intro.module.css";

/**
 * First-visit entrance: the monogram draws, the name rises, the veil lifts.
 * Runs once per browser session; skipped for reduced motion. An inline
 * script in <head> adds html.intro before paint so there's no flash.
 */
export function Intro() {
  const [phase, setPhase] = useState<"play" | "leave" | "gone">("play");

  useEffect(() => {
    const root = document.documentElement;
    // Without html.intro the veil is display:none, so there's nothing to do
    if (!root.classList.contains("intro")) return;
    const t1 = setTimeout(() => {
      setPhase("leave");
      root.classList.remove("intro");
      try {
        sessionStorage.setItem("rg-intro", "1");
      } catch {}
    }, 1900);
    const t2 = setTimeout(() => setPhase("gone"), 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      root.classList.remove("intro");
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`${s.veil} ${phase === "leave" ? s.leave : ""}`} aria-hidden="true">
      <div className={s.center}>
        <Mark size={64} className={s.mark} />
        <p className={s.word}>
          <span>Raj</span> <span>Gupta</span> <span>Shopify Developer</span>
        </p>
      </div>
      <span className={s.bar} />
    </div>
  );
}

export const introScript = `try{if(!sessionStorage.getItem('rg-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}`;
