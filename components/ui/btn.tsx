import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function ArrowDown() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Props = {
  children: string;
  href?: string;
  variant?: "dark" | "light" | "ghost";
  size?: "md" | "sm";
  icon?: "arrow" | "down";
  external?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  "data-open-form"?: boolean;
};

function Inner({ children, icon = "arrow" }: { children: string; icon?: "arrow" | "down" }) {
  const Icon = icon === "down" ? ArrowDown : ArrowUpRight;
  return (
    <>
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="btn-icon" aria-hidden="true">
        <Icon />
        <Icon />
      </span>
    </>
  );
}

/** Pill button with rolling label + arrow swap. Renders a Link, <a> or <button>. */
export function Btn({ children, href, variant = "dark", size = "md", icon, external, className = "", onClick, type = "button", disabled, ...rest }: Props) {
  const cls = ["btn", variant === "light" ? "light" : variant === "ghost" ? "ghost" : "", size === "sm" ? "sm" : "", className]
    .filter(Boolean)
    .join(" ");
  const inner: ReactNode = <Inner icon={icon}>{children}</Inner>;
  if (href && external)
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  if (href)
    return (
      <Link className={cls} href={href} onClick={onClick}>
        {inner}
      </Link>
    );
  return (
    <button className={cls} type={type} onClick={onClick} disabled={disabled} data-open-form={rest["data-open-form"] ? "" : undefined}>
      {inner}
    </button>
  );
}
