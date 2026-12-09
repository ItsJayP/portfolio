"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * Custom cursor: a dot that follows exactly + a ring that lags behind.
 * Any element with `data-cursor="label"` grows the ring and shows the label;
 * `data-cursor=""` just grows it. Only mounts behaviour on fine pointers with motion allowed.
 *
 * Technique: gsap.quickTo() creates a reusable tween per property — far cheaper than
 * creating a new tween on every pointermove.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const labelEl = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState("");

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
      document.documentElement.classList.add("has-cursor");
      gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      gsap.set(labelEl.current, { autoAlpha: 0 });

      const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
      const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
      const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
      const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

      let visible = false;
      const move = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 });
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      };

      const over = (e: PointerEvent) => {
        const target = (e.target as Element).closest<HTMLElement>("[data-cursor], a, button, [role='button']");
        const text = target?.dataset.cursor ?? "";
        setLabel(text);
        gsap.to(circle.current, {
          scale: target ? (text ? 2.4 : 1.6) : 1,
          backgroundColor: text ? "var(--heat)" : "rgba(0,0,0,0)",
          borderColor: text ? "var(--heat)" : "var(--line-strong)",
          duration: 0.5,
        });
        gsap.to(labelEl.current, { autoAlpha: text ? 1 : 0, scale: text ? 1 : 0.6, duration: 0.4 });
        gsap.to(dot.current, { scale: target ? 0 : 1, duration: 0.3 });
      };

      const leave = () => {
        visible = false;
        gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 });
      };

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        document.documentElement.classList.remove("has-cursor");
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden [.has-cursor_&]:block">
      <div ref={ring} className="fixed top-0 left-0 flex size-12 items-center justify-center">
        <div ref={circle} className="absolute inset-0 rounded-full border border-line-strong" />
        <span ref={labelEl} className="relative font-mono text-[10px] font-medium tracking-widest whitespace-nowrap text-ink uppercase">
          {label}
        </span>
      </div>
      <div ref={dot} className="fixed top-0 left-0 size-1.5 rounded-full bg-frost mix-blend-difference" />
    </div>
  );
}
