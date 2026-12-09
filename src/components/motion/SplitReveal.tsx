"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, SplitText, MQ } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  id?: string;
  children: ReactNode;
  className?: string;
  /** "lines" masks each line and slides words up — the classic editorial reveal. */
  type?: "lines" | "words" | "chars";
  delay?: number;
  stagger?: number;
  /** Animate when scrolled into view (default) or immediately once `play` is true. */
  trigger?: "scroll" | "manual";
  play?: boolean;
};

/**
 * Text-split reveal using GSAP SplitText (free since GSAP 3.13).
 *
 * Techniques worth knowing:
 *  - `mask: "lines"` wraps each line in an overflow-clipped box, so words rise from "behind" an edge.
 *  - `autoSplit: true` re-splits when fonts load or the element resizes (line breaks change!),
 *    and `onSplit` returns the animation so GSAP can rebuild it in place.
 *  - SplitText adds aria-label to the parent and aria-hidden to the pieces, so screen readers
 *    still hear one clean sentence instead of letter soup.
 *  - Everything sits inside gsap.matchMedia(MQ.motion): reduced-motion users get static text.
 */
export function SplitReveal({
  as: Tag = "div",
  id,
  children,
  className,
  type = "lines",
  delay = 0,
  stagger,
  trigger = "scroll",
  play = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!play) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(ref.current!, {
          type: type === "chars" ? "lines,words,chars" : "lines,words",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            gsap.set(ref.current, { visibility: "visible" });
            const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: 115,
              rotate: type === "lines" ? 2 : 0,
              duration: 1.2,
              delay,
              stagger: stagger ?? (type === "chars" ? 0.02 : type === "words" ? 0.04 : 0.09),
              scrollTrigger:
                trigger === "scroll" ? { trigger: ref.current, start: "top 88%", once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
      // Reduced motion: just un-hide.
      mm.add(MQ.reduce, () => gsap.set(ref.current, { visibility: "visible" }));
      return () => mm.revert();
    },
    { scope: ref, dependencies: [play] },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
