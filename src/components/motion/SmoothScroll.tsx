"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToSection } from "@/lib/scroll-to";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so Lenis and ScrollTrigger
 * read the *same* scroll value on the *same* frame (no jitter on pinned sections).
 * Disabled for reduced-motion users and on touch devices (native momentum scrolling is better there).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const instance = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000); // gsap time is in seconds
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Freeze scrolling while the preloader is up (it toggles html.is-loading).
    const html = document.documentElement;
    const syncLoading = () =>
      html.classList.contains("is-loading") ? instance.stop() : instance.start();
    syncLoading();
    const mo = new MutationObserver(syncLoading);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    // eslint-disable-next-line react-hooks/set-state-in-effect -- expose the instance once it exists
    setLenis(instance);

    return () => {
      mo.disconnect();
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // On route change: jump to top (or to the "#section" in the URL) and re-measure every ScrollTrigger.
  // The hash is resolved *after* the refresh, because pinned sections change where everything below them sits.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) {
      lenis?.scrollTo(0, { immediate: true, force: true });
      const id = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(id);
    }

    // Layout keeps settling for a moment after arrival (window load re-measures pins, fonts swap,
    // split text re-flows), which moves the target. Follow it until it settles or the user takes over.
    const go = () => scrollToSection(hash, lenis, true);
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      go();
    });
    const ro = new ResizeObserver(go);
    ro.observe(document.body);
    ScrollTrigger.addEventListener("refresh", go);
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const stop = () => {
      ro.disconnect();
      ScrollTrigger.removeEventListener("refresh", go);
      userEvents.forEach((ev) => window.removeEventListener(ev, stop));
    };
    userEvents.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
    const timeout = window.setTimeout(stop, 3000);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(timeout);
      stop();
    };
  }, [pathname, lenis]);

  return <LenisContext value={lenis}>{children}</LenisContext>;
}
