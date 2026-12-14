import { Mark } from "./mark";
import s from "./badge.module.css";

/** Rotating text ring with the monogram in the middle. */
export function Badge({ className = "", text = "Shopify developer · Based in India · " }: { className?: string; text?: string }) {
  const ring = text;
  return (
    <div className={`${s.wrap} ${className}`} data-rv="scale" style={{ "--rd": "300ms" } as React.CSSProperties} aria-hidden="true">
      <svg className={s.ring} viewBox="0 0 200 200">
        <defs>
          <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="500" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className={s.core}>
        <Mark size={44} />
      </span>
    </div>
  );
}
