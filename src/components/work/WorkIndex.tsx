"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import type { Project } from "@/lib/projects";
import { ProjectMedia } from "@/components/work/ProjectMedia";

/**
 * Work index: an editorial table of projects. On fine pointers a floating preview follows the
 * cursor, tilting with horizontal velocity; previews stack and crossfade as you move between rows.
 * On touch, each row simply shows its thumbnail inline.
 *
 * Technique: quickTo for x/y (smooth follow) + velocity → rotation, computed from the delta
 * between pointer events. The preview is aria-hidden: the row link carries all the meaning.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const el = preview.current!;
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
        const qx = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
        const qy = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
        const qr = gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3" });
        let lastX = 0;

        const move = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect();
          qx(e.clientX - r.left);
          qy(e.clientY - r.top);
          qr(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        };
        const enter = () => gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" });
        const leave = () => gsap.to(el, { autoAlpha: 0, scale: 0.6, duration: 0.5, ease: "expo.out" });

        const list = root.current!.querySelector("ol")!;
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerenter", enter);
        list.addEventListener("pointerleave", leave);
        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerenter", enter);
          list.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <div className="label hidden grid-cols-12 gap-6 border-b border-line pb-4 md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Project</span>
        <span className="col-span-3">Category</span>
        <span className="col-span-2">Role</span>
        <span className="col-span-1 text-right">Year</span>
      </div>

      <ol onPointerLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              data-cursor="Open"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`group grid grid-cols-12 items-center gap-x-6 gap-y-4 py-8 transition-[opacity,padding] duration-500 ease-expo md:py-10 md:hover:pl-4 ${active !== null && active !== i ? "md:opacity-40" : ""}`}
            >
              <span className="label col-span-2 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="col-span-10 text-[clamp(2rem,5.5vw,5rem)] leading-[0.9] font-medium tracking-[-0.05em] transition-colors duration-300 group-hover:text-heat md:col-span-5">
                {p.title}
              </h2>
              <div className="col-span-12 md:hidden">
                <ProjectMedia project={p} sizes="100vw" className="aspect-[16/10]" morph={false} />
              </div>
              <span className="col-span-6 text-sm text-mist md:col-span-3">{p.category}</span>
              <span className="col-span-6 hidden text-sm text-mist md:col-span-2 md:block">{p.role.split(" — ")[0]}</span>
              <span className="label col-span-6 text-right md:col-span-1">{p.year}</span>
            </Link>
          </li>
        ))}
      </ol>

      {/* Floating preview (desktop). Every project image is mounted; only the active one is visible. */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 z-20 hidden aspect-[16/10] w-[min(32vw,30rem)] overflow-hidden md:block"
      >
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className={`absolute inset-0 transition-[opacity,clip-path] duration-700 ease-expo ${active === i ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "opacity-0 [clip-path:inset(100%_0_0_0)]"}`}
          >
            {p.cover ? (
              <Image src={p.cover.src} alt="" fill sizes="32vw" className="object-cover object-top" />
            ) : (
              <div className="flex size-full items-end bg-ink-3 p-6">
                <span className="text-5xl font-semibold tracking-[-0.06em]">
                  {p.title.split(" ")[0]}
                  <span className="text-heat">.</span>
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
