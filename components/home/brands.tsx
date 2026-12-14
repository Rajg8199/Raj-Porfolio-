import { brands } from "@/lib/content";
import s from "./brands.module.css";

/** "In good company": an endless, hover-pausable marquee of brand names. */
export function Brands() {
  const row = [...brands, ...brands];
  return (
    <section className={s.brands} aria-labelledby="brands-h" data-tone="canvas">
      <div className="wrap">
        <h2 id="brands-h" className={s.title} data-rv="up">
          Brands I&apos;ve built for
        </h2>
      </div>
      <div className={s.viewport} data-rv="fade">
        <ul className={s.track}>
          {row.map((b, i) => (
            <li key={i} className={s.cell} aria-hidden={i >= brands.length}>
              <span className={s.name}>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
