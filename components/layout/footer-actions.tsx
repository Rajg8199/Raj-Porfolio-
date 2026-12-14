"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      aria-live="polite"
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export function BackToTop({ className = "" }: { className?: string }) {
  return (
    <button
      className={className}
      onClick={() => {
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      Back to top
      <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
