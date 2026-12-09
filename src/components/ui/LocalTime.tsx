"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** Live local time in Saskatoon. Renders a placeholder on the server to avoid hydration mismatch. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.location.timeZone,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      <time suppressHydrationWarning>{time ?? "--:--"}</time> CST
    </span>
  );
}
