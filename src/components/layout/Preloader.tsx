"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro-store";
import { INTRO_SEEN_KEY as SEEN_KEY } from "@/lib/boot-script";

/**
 * First-visit preloader with a 000 → 100 counter.
 *
 * It is honest-ish: the count runs while fonts load, and only exits once `document.fonts.ready`
 * resolves — so the hero's type never reflows after the curtain lifts.
 * Repeat visits in the same session and reduced-motion users never see it: an inline script in
 * <head> sets html[data-preloaded] before first paint and CSS hides the overlay.
 *
 * The hero's large heading is already painted *underneath* the overlay, so it is the LCP element
 * at first paint — the preloader doesn't delay Largest Contentful Paint.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.hasAttribute("data-preloaded")) {
        markIntroDone();
        return;
      }

      html.classList.add("is-loading");
      const counter = { v: 0 };
      const fontsReady = document.fonts?.ready ?? Promise.resolve();

      const tl = gsap.timeline({ paused: true });
      tl.to(counter, {
        v: 100,
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .to(bar.current, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .addPause("+=0", () => {
          fontsReady.then(() => tl.play());
        })
        .to("[data-pl-line]", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.04 })
        .add(() => markIntroDone(), "-=0.15")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.2")
        .add(() => {
          html.classList.remove("is-loading");
          html.setAttribute("data-preloaded", "");
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* private mode — fine */
          }
        });

      tl.play();
      return () => {
        tl.kill();
        html.classList.remove("is-loading");
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[80] flex flex-col justify-between bg-ink-2 p-[var(--gutter)] [clip-path:inset(0_0_0_0)]"
    >
      <div className="flex justify-between overflow-hidden">
        <span data-pl-line className="label block">
          Jay Patel — Portfolio
        </span>
        <span data-pl-line className="label block">
          Cold start
        </span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="overflow-hidden">
          <span
            data-pl-line
            ref={count}
            className="block font-sans text-[clamp(5rem,22vw,20rem)] leading-[0.8] font-medium tracking-[-0.06em] tabular-nums"
          >
            000
          </span>
        </div>
        <div className="mb-4 h-px w-[min(40vw,24rem)] bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-heat" />
        </div>
      </div>
    </div>
  );
}
