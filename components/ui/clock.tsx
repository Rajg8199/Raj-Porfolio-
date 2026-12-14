"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";

/** Live local time in India. Renders nothing on the server to avoid hydration drift. */
export function Clock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const tick = () => setNow(fmt.format(new Date()).toLowerCase().replace(" ", " "));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className} suppressHydrationWarning>
      {now || " "}
    </span>
  );
}
