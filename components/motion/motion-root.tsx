"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * One client island that powers page-wide motion:
 *  - Lenis smooth scrolling (skipped for reduced-motion users)
 *  - reveal-on-scroll for every [data-rv] and .split element (adds .in)
 *  - section "tones": a [data-tone] section crossing the viewport centre
 *    recolours the whole page, as the background drifts between sections
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Lenis: created once
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -90 } });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Reveals + tones: re-scanned on each route
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("rv");

    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealIO.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const toneIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const tone = (e.target as HTMLElement).dataset.tone || "canvas";
            root.dataset.tone = tone;
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    const scan = () => {
      document.querySelectorAll("[data-rv]:not(.in), .split:not(.in), .sec-head:not(.in)").forEach((el) => revealIO.observe(el));
      document.querySelectorAll("[data-tone]").forEach((el) => {
        if (el !== root) toneIO.observe(el);
      });
    };
    scan();
    // Content that mounts later (dialogs, client sections) gets picked up too
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    // Hash links from other routes (e.g. /#work)
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          if (window.__lenis) window.__lenis.scrollTo(target as HTMLElement, { offset: -90, immediate: true });
          else target.scrollIntoView();
        }, 60);
      }
    } else {
      window.__lenis?.scrollTo(0, { immediate: true });
    }

    return () => {
      revealIO.disconnect();
      toneIO.disconnect();
      mo.disconnect();
      root.dataset.tone = "canvas";
    };
  }, [pathname]);

  return null;
}
