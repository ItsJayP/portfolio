"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Echoes the path the visitor asked for — a small "the server is talking to you" detail. */
export function RequestedPath() {
  // The 404 page is prerendered once, so the URL is only known in the browser.
  const [path, setPath] = useState("/…");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after hydration
  useEffect(() => setPath(window.location.pathname), []);
  return <span className="text-frost">{path}</span>;
}

/**
 * Giant "404" whose digits shy away from the cursor (each at a different strength),
 * and drift gently on their own on touch devices. Decorative: the real heading is sr-only.
 */
export function NotFoundDigits() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const digits = gsap.utils.toArray<HTMLElement>("[data-digit]");
      const mm = gsap.matchMedia();

      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const movers = digits.map((d, i) => ({
          x: gsap.quickTo(d, "x", { duration: 0.9, ease: "power3" }),
          y: gsap.quickTo(d, "y", { duration: 0.9, ease: "power3" }),
          r: gsap.quickTo(d, "rotation", { duration: 1.2, ease: "power3" }),
          s: [-0.08, 0.12, -0.05][i] ?? 0.1,
        }));
        const move = (e: PointerEvent) => {
          const dx = e.clientX - window.innerWidth / 2;
          const dy = e.clientY - window.innerHeight / 2;
          movers.forEach((m) => {
            m.x(-dx * m.s);
            m.y(-dy * m.s);
            m.r(dx * m.s * 0.05);
          });
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });

      mm.add(`(hover: none) and ${MQ.motion}`, () => {
        digits.forEach((d, i) =>
          gsap.to(d, { y: "-=18", rotation: i % 2 ? 3 : -3, duration: 2.4 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="flex text-[clamp(8rem,34vw,30rem)] leading-[0.78] font-semibold tracking-[-0.08em] select-none">
      <span data-digit className="inline-block">4</span>
      <span data-digit className="inline-block text-heat">0</span>
      <span data-digit className="inline-block">4</span>
    </div>
  );
}
