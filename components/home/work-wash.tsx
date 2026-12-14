"use client";

import { useEffect } from "react";

/**
 * Hovering a project card in Selected work washes the page in that project's colour
 * (data-wash on <html>, read by globals.css). Desktop pointers only.
 */
export function WorkWash() {
  useEffect(() => {
    const root = document.documentElement;
    const grid = document.querySelector<HTMLElement>("#work [data-wash-grid]");
    if (!grid || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const clear = () => {
      root.removeAttribute("data-wash");
      root.style.removeProperty("--wash");
    };
    // Page-wide: whatever the pointer is over decides the wash, so it always resets.
    const onOver = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-wash]");
      if (card && grid.contains(card) && card.dataset.wash) {
        root.style.setProperty("--wash", card.dataset.wash);
        root.setAttribute("data-wash", "");
      } else if (root.hasAttribute("data-wash")) {
        clear();
      }
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      clear();
    };
  }, []);

  return null;
}
