"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/lib/content";
import { Mark } from "@/components/ui/mark";
import { Clock } from "@/components/ui/clock";
import { openProjectForm } from "@/components/contact/open-form";
import { Btn } from "@/components/ui/btn";
import s from "./nav.module.css";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setPast(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change (adjusting state during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll while the menu is open
  useEffect(() => {
    const l = window.__lenis;
    if (open) {
      l?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      l?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goTop = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className={`${s.nav} ${scrolled ? s.scrolled : ""}`} aria-label="Main">
        <div className={s.bar}>
          <Link href="/" className={s.brand} onClick={goTop} aria-label={`${site.name}, home`}>
            <Mark size={28} className={s.mark} />
            <span>{site.name}</span>
          </Link>

          <ul className={s.links}>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={s.right}>
            <span className={s.sep} aria-hidden="true" />
            <span className={s.loc}>
              <span className={s.dot} aria-hidden="true" />
              {site.location}
              <span aria-hidden="true">·</span>
              <Clock className={s.time} />
            </span>
            <Btn size="sm" variant={scrolled ? "light" : "dark"} className={s.cta} onClick={openProjectForm}>
              Let&apos;s work together
            </Btn>
            <button
              className={s.burger}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile floating CTA */}
      <div className={`${s.float} ${past || open ? s.floatIn : ""} ${open ? s.floatOpen : ""}`}>
        <Btn size="sm" variant="light" className={s.floatCta} onClick={openProjectForm}>
          Let&apos;s work together
        </Btn>
        <button
          className={`${s.burger} ${s.floatBurger}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={s.menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0 round 0 0 28px 28px)" }}
            animate={{ clipPath: "inset(0 0 0% 0 round 0 0 0px 0px)" }}
            exit={{ clipPath: "inset(0 0 100% 0 round 0 0 28px 28px)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <ul className={s.menuLinks}>
              {[{ label: "Home", href: "/" }, ...nav].map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={n.href} onClick={() => setOpen(false)}>
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className={s.menuFoot}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.55 }}
            >
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phone}</a>
              <span className={s.menuMeta}>
                <span className={s.dot} aria-hidden="true" /> {site.location} · <Clock />
              </span>
              <Btn
                variant="light"
                onClick={() => {
                  setOpen(false);
                  openProjectForm();
                }}
              >
                Let&apos;s work together
              </Btn>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
