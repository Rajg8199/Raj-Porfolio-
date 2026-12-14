import { experience } from "@/lib/content";
import { Split } from "@/components/ui/split";
import { OpenFormBtn } from "@/components/contact/open-form";
import s from "./experience.module.css";

export function Experience({ id = "experience" }: { id?: string }) {
  return (
    <section className={`sec ${s.exp}`} id={id} data-tone="canvas" aria-labelledby={`${id}-h`}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.aside}>
          <div className={s.sticky}>
            <Split as="h2" id={`${id}-h`} className={s.title} lines={["Where I've", "built things."]} />
            <p className={s.intro} data-rv="up" style={{ "--rd": "200ms" } as React.CSSProperties}>
              From testing software to building storefronts. Each role taught me something I still use on every Shopify build.
            </p>
            <div data-rv="up" style={{ "--rd": "300ms" } as React.CSSProperties}>
              <OpenFormBtn>Start a project</OpenFormBtn>
            </div>
          </div>
        </div>

        <ol className={s.list}>
          {experience.map((r, i) => (
            <li key={r.company} className={s.item} data-rv="up">
              <span className={s.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={s.body}>
                <h3 className="h3">{r.company}</h3>
                <p className={s.role}>{r.title}</p>
                <p className={s.sum}>{r.summary}</p>
                {r.period && <span className={s.period}>{r.period}</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
