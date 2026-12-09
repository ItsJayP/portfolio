"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, SplitText, MQ } from "@/lib/gsap";

/**
 * Words warm from mist → frost as you scroll through the paragraph.
 * Both colours pass WCAG AA on the background, so the text is readable at every scroll position.
 *
 * Technique: `scrub: true` ties the tween's progress directly to the scroll position
 * (instead of playing on a timer), and the per-word `stagger` spreads that progress across
 * the paragraph — so reading pace literally follows scroll pace.
 */
export function ScrubWords({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // GSAP interpolates real colours, not var() strings — resolve the design tokens first.
        const css = getComputedStyle(document.documentElement);
        const from = css.getPropertyValue("--mist").trim() || "#8d97a5";
        const to = css.getPropertyValue("--frost").trim() || "#e6ecf1";
        const split = SplitText.create(ref.current!, {
          type: "words",
          autoSplit: true,
          aria: "none", // words stay real text nodes; no aria-label needed (and <p> may not carry one)
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { color: from },
              {
                color: to,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 50%", scrub: true },
              },
            );
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
