import type { ReactNode } from "react";

/**
 * Infinite marquee in pure CSS: render the content twice and translate the track by -50%.
 * No JS, no layout thrash, pauses on hover, stops entirely under reduced motion (see globals.css).
 * The duplicate is aria-hidden so screen readers only hear it once.
 */
export function Marquee({
  children,
  duration = 30,
  className,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={`marquee overflow-hidden ${className ?? ""}`}>
      <div
        className="marquee-track flex w-max"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
