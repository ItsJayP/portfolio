"use client";

import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { useIntroDone } from "@/lib/intro-store";

/** Top-of-page title block. The title reveal waits for the preloader (first visit) to finish. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  const ready = useIntroDone();
  return (
    <header className="container-x pt-[calc(var(--header-h)+clamp(4rem,12vw,10rem))] pb-[clamp(3rem,8vw,6rem)]">
      <p className="label mb-8">{eyebrow}</p>
      <SplitReveal
        as="h1"
        type="chars"
        trigger="manual"
        play={ready}
        className="display-tight text-[length:var(--text-mega)] font-semibold"
      >
        {title}
      </SplitReveal>
      {children && <div className="mt-10 max-w-2xl text-lg text-mist">{children}</div>}
    </header>
  );
}
