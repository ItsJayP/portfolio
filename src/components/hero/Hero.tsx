"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, SplitText, MQ } from "@/lib/gsap";
import { useIntroDone } from "@/lib/intro-store";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { site } from "@/lib/site";
import { LocalTime } from "@/components/ui/LocalTime";
import type { FrostControls } from "./FrostField";

// Code-split: the WebGL module is only downloaded on capable devices, after first paint.
const FrostField = dynamic(() => import("./FrostField"), { ssr: false });

/** Decide whether this device should get WebGL at all. */
function canUseWebGL() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4) return false;
  if ((nav.hardwareConcurrency ?? 8) < 4) return false;
  // No test context here: creating one is slow and blocks hydration. FrostField falls back itself.
  return typeof WebGLRenderingContext !== "undefined";
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const controls = useRef<FrostControls>({ scroll: 0, intro: 0 });
  const introDone = useIntroDone();
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState(false);
  const [glReady, setGlReady] = useState(false);

  // Load WebGL when the browser is idle, so it never competes with first paint.
  useEffect(() => {
    if (!canUseWebGL()) return;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const id = ric(() => setWebgl(true));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
  }, []);

  // Intro: frost grows in, the name "thaws" from blur, char by char, in random order.
  useGSAP(
    () => {
      if (!introDone) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap.to(controls.current, { intro: 1, duration: 2.6, ease: "power2.out" });

        const split = SplitText.create(title.current!, { type: "chars", charsClass: "inline-block will-change-[filter,transform]" });
        gsap.set(title.current, { filter: "none", scale: 1 }); // hand the blur from the parent to the chars
        gsap.fromTo(
          split.chars,
          { filter: "blur(18px)", yPercent: 18, opacity: 0.25 },
          {
            filter: "blur(0px)",
            yPercent: 0,
            opacity: 1,
            duration: 1.8,
            ease: "expo.out",
            stagger: { each: 0.06, from: "random" },
            onComplete: () => split.revert(),
          },
        );
        gsap.fromTo(
          "[data-hero-fade]",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.5 },
        );

        // Scroll-out: name drifts down and the frost thickens & dims as you leave.
        gsap.to(title.current, {
          yPercent: 35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(controls.current, {
          scroll: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return () => split.revert();
      });

      mm.add(MQ.reduce, () => {
        controls.current.intro = 1;
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [introDone] },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[36rem] overflow-hidden">
      {/* Static base layer: what everyone sees first, and all that low-end / no-WebGL devices see. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,var(--ink-3)_0%,var(--ink)_60%)]"
      />
      {webgl && (
        <div className={`absolute inset-0 transition-opacity duration-[1500ms] ${glReady ? "opacity-100" : "opacity-0"}`}>
          <FrostField
            controls={controls}
            reducedMotion={reduced}
            onReady={() => setGlReady(true)}
            onFail={() => setWebgl(false)}
          />
        </div>
      )}

      <div className="container-x pointer-events-none relative z-10 flex h-full flex-col justify-between pt-[calc(var(--header-h)+1.5rem)] pb-6 md:pb-8">
        {/* Top metadata row — a technical, instrument-panel feel. */}
        <div className="label grid grid-cols-2 gap-y-2 md:grid-cols-12">
          <p data-hero-fade className="md:col-span-3">
            {site.role}
          </p>
          <p data-hero-fade className="text-right md:col-span-3 md:col-start-6 md:text-left">
            {site.location.city} — {site.location.coords}
          </p>
          <p data-hero-fade className="hidden md:col-span-2 md:col-start-11 md:block md:text-right">
            <LocalTime />
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12">
          <p
            data-hero-fade
            className="max-w-[22ch] font-serif text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.05] tracking-[-0.01em] md:col-span-6 md:col-start-7"
          >
            Software developer building the whole stack — from <em>database schema</em> to{" "}
            <em className="text-heat">the last pixel.</em>
          </p>
        </div>

        <div>
          <h1
            ref={title}
            id="hero-title"
            className="hero-title display-tight -ml-[0.04em] text-[clamp(5.5rem,30vw,12rem)] font-semibold md:text-[length:var(--text-display)]"
          >
            <span className="block md:inline">Jay</span> <span className="block md:inline">Patel</span>
            <span className="sr-only">, full-stack software developer</span>
          </h1>
          <div className="label mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <span data-hero-fade className="flex items-center gap-2 text-frost">
              <span className="size-1.5 rounded-full bg-heat" aria-hidden="true" />
              {site.availability}
            </span>
            <span data-hero-fade className="hidden items-center gap-3 sm:flex">
              <span className="relative block h-6 w-px overflow-hidden bg-line" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_var(--ease-in-out-quart)_infinite] bg-frost motion-reduce:animate-none" />
              </span>
              Scroll — your cursor is a heat source
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
