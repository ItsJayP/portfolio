"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * Magnetic wrapper: the child drifts toward the pointer while hovered, then springs back.
 *
 * Technique: measure the element's centre on enter, map pointer offset × strength to x/y
 * with quickTo, and release with an elastic ease. The inner element moves a little
 * further than the outer, which gives the "label floats inside the button" parallax.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const el = outer.current!;
        const ox = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
        const oy = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
        const ix = gsap.quickTo(inner.current, "x", { duration: 0.6, ease: "power3" });
        const iy = gsap.quickTo(inner.current, "y", { duration: 0.6, ease: "power3" });

        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          ox(x * strength);
          oy(y * strength);
          ix(x * strength * 0.5);
          iy(y * strength * 0.5);
        };
        const leave = () => {
          gsap.to([el, inner.current], { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.35)" });
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: outer },
  );

  return (
    <div ref={outer} className={`inline-block ${className ?? ""}`}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
