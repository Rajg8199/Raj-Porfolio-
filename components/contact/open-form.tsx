"use client";

import { Btn } from "@/components/ui/btn";

export const OPEN_FORM_EVENT = "rg:open-form";

export function openProjectForm() {
  window.dispatchEvent(new Event(OPEN_FORM_EVENT));
}

/** A Btn that opens the project enquiry dialog from anywhere on the site. */
export function OpenFormBtn({
  children = "Let's work together",
  variant = "dark",
  size = "md",
  className,
}: {
  children?: string;
  variant?: "dark" | "light" | "ghost";
  size?: "md" | "sm";
  className?: string;
}) {
  return (
    <Btn variant={variant} size={size} className={className} onClick={openProjectForm}>
      {children}
    </Btn>
  );
}
