"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { projects } from "@/lib/projects";
import { ProjectMedia } from "@/components/work/ProjectMedia";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { AnchorLink } from "@/components/motion/AnchorLink";

/**
 * Selected work.
 *  Desktop: the section pins and vertical scroll drives a horizontal track (classic "hscroll").
 *  Mobile:  a vertical stack where each image un-crops (clip-path) and settles (scale) as it enters.
 *  Reduced motion: a plain grid — no pinning, no scrubbing.
 *
 * Technique — pinned horizontal scroll:
 *   distance = track.scrollWidth - viewport width
 *   tween x: -distance, with scrollTrigger { pin: true, scrub: 1, end: "+=" + distance }
 *   `scrub: 1` adds one second of smoothing; `invalidateOnRefresh` recomputes on resize.
 *   Per-panel parallax uses `containerAnimation`, which lets a ScrollTrigger watch an element
 *   moving *horizontally inside* the pinned tween.
 */
export function SelectedWork() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]", el).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });

      mm.add(`${MQ.mobile} and ${MQ.motion}`, () => {
        gsap.utils.toArray<HTMLElement>("[data-card-media]", track.current).forEach((m) => {
          gsap.fromTo(
            m,
            { clipPath: "inset(12% 8% 12% 8%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: m, start: "top 95%", end: "top 45%", scrub: true } },
          );
          gsap.fromTo(
            m.querySelector("[data-parallax]"),
            { scale: 1.25 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: m, start: "top 95%", end: "bottom 30%", scrub: true } },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" tabIndex={-1} aria-label="Selected work" className="relative overflow-hidden outline-none">
      <div ref={track} className="hscroll-track container-x flex flex-col gap-20 pb-24">
        {/* Intro panel */}
        <div className="hscroll-intro flex shrink-0 flex-col justify-between gap-10">
          <SectionLabel index="02">Selected work</SectionLabel>
          <div>
            <SplitReveal as="h2" className="display-tight text-[length:var(--text-mega)] font-semibold">
              Things I&apos;ve shipped
            </SplitReveal>
            <p className="mt-8 max-w-sm text-mist">
              {projects.length} case studies — from a government AI hub to products I designed, built and deployed
              solo.
            </p>
          </div>
          <p className="hscroll-hint label hidden">Keep scrolling →</p>
        </div>

        {projects.map((p, i) => (
          <article key={p.slug} className="hscroll-panel shrink-0">
            <Link prefetch href={`/work/${p.slug}`} className="group block" data-cursor="View case">
              <div data-card-media className="overflow-hidden">
                <div data-parallax className="scale-[1.14]">
                  <ProjectMedia
                    project={p}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="aspect-[16/10]"
                  />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-line pt-4">
                <span className="label text-heat!">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[clamp(1.75rem,3vw,3rem)] leading-none font-medium tracking-[-0.04em]">
                  {p.title}
                </h3>
                <span className="label">{p.year}</span>
                <span />
                <p className="label col-span-2">{p.category}</p>
              </div>
            </Link>
          </article>
        ))}

        <div className="hscroll-outro flex shrink-0 items-center">
          <AnchorLink
            href="/#contact"
            className="group flex items-center gap-6 text-[length:var(--text-h2)] font-medium tracking-[-0.04em]"
            data-cursor="Say hi"
          >
            <span className="link-draw">Let&apos;s talk</span>
            <span className="inline-flex size-[1.4em] items-center justify-center rounded-full border border-line-strong text-[0.5em] transition-colors duration-500 group-hover:border-heat group-hover:bg-heat group-hover:text-ink">
              →
            </span>
          </AnchorLink>
        </div>
      </div>

      <div aria-hidden="true" className="hscroll-progress absolute inset-x-[var(--gutter)] bottom-10 hidden h-px bg-line">
        <div ref={progress} className="h-full origin-left scale-x-0 bg-heat" />
      </div>
    </section>
  );
}
