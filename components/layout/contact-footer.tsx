import Link from "next/link";
import { nav, site } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { OpenFormBtn } from "@/components/contact/open-form";
import { Clock } from "@/components/ui/clock";
import { CopyEmail, BackToTop } from "./footer-actions";
import { FooterScene, LineMark } from "./footer-scene";
import s from "./contact-footer.module.css";

export function ContactFooter() {
  const socials = [
    site.socials.linkedin && { label: "LinkedIn", href: site.socials.linkedin },
    site.socials.github && { label: "GitHub", href: site.socials.github },
    { label: "Email", href: `mailto:${site.email}` },
    { label: `Call ${site.phone}`, href: site.phoneHref },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className={s.outer} id="contact" data-tone="canvas">
      <div className={s.panel}>
        <FooterScene className={s.scene} />
        <span className="grain" aria-hidden="true" />

        <div className={s.top}>
          <Split as="h2" className={s.title} lines={["Ready to build a store", "that actually sells?"]} />
          <p className={s.invite} data-rv="up" style={{ "--rd": "150ms" } as React.CSSProperties}>
            Whether it&apos;s a new Shopify build, a product page that needs to work harder or a store that needs to be faster, I&apos;d love to hear about it.
          </p>
          <div className={s.cta} data-rv="up" style={{ "--rd": "250ms" } as React.CSSProperties}>
            <OpenFormBtn>Let&apos;s work together</OpenFormBtn>
            <span className={s.or}>or email</span>
            <a className={s.mail} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail email={site.email} className={s.copy} />
          </div>
        </div>

        <div className={s.cols}>
          <div className={s.col}>
            <span className="eyebrow">Navigate</span>
            <ul className={s.navList}>
              {[{ label: "Home", href: "/" }, ...nav].map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.col}>
            <span className="eyebrow">Elsewhere</span>
            <ul className={s.social}>
              {socials.map((so) => (
                <li key={so.label}>
                  <a href={so.href} target={so.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {so.label}
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <LineMark className={s.mark} />

        <div className={s.bottom}>
          <span className={s.loc}>
            <span className={s.dot} aria-hidden="true" />
            {site.location} · <Clock className={s.time} /> {site.tzLabel}
          </span>
          <span>
            © {new Date().getFullYear()} {site.name} · Shopify Developer, {site.location}
          </span>
          <BackToTop className={s.top2} />
        </div>
      </div>
    </footer>
  );
}
