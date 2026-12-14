import Image from "next/image";
import { site } from "@/lib/content";
import s from "./portrait.module.css";

/** Portrait, or an editorial placeholder until a real photo is added. */
export function Portrait({ priority = false }: { priority?: boolean }) {
  if (site.portrait) {
    return (
      <figure className={s.frame}>
        <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 900px) 90vw, 520px" className={s.img} priority={priority} />
      </figure>
    );
  }
  return (
    <figure className={`${s.frame} ${s.empty}`} aria-label="Portrait placeholder">
      <span className="grain" aria-hidden="true" />
      <span className={s.mono} aria-hidden="true">
        RG
      </span>
      <figcaption className={s.cap}>
        <span className="eyebrow">Portrait</span>
        <span>Add /public/raj-portrait.jpg</span>
      </figcaption>
    </figure>
  );
}
