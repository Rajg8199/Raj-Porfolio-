import type { CSSProperties, ElementType, ReactNode } from "react";

type Line = string | { text: string; className?: string };

/**
 * Server-rendered split heading. Each word sits in an overflow mask and rises
 * in with a stagger once the motion root adds `.in`. Screen readers get the
 * plain sentence through aria-label.
 */
export function Split({
  as: Tag = "h2",
  lines,
  className = "",
  step = 60,
  delay = 0,
  id,
  style,
}: {
  as?: ElementType;
  lines: Line[];
  className?: string;
  step?: number;
  delay?: number;
  id?: string;
  style?: CSSProperties;
}) {
  let i = 0;
  const label = lines.map((l) => (typeof l === "string" ? l : l.text)).join(" ");
  const out: ReactNode[] = lines.map((l, li) => {
    const text = typeof l === "string" ? l : l.text;
    const cls = typeof l === "string" ? undefined : l.className;
    const words = text.split(" ");
    return (
      <span key={li} className={cls} style={{ display: "block" }}>
        {words.map((w, wi) => {
          const d = delay + i++ * step;
          return (
            <span key={wi}>
              <span className="ln">
                <span style={{ "--rd": `${d}ms` } as CSSProperties}>{w}</span>
              </span>
              {wi < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    );
  });
  return (
    <Tag id={id} className={`split ${className}`} aria-label={label} style={style}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
