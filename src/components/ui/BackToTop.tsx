"use client";

import { useLenis } from "@/components/motion/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <Magnetic>
      <button
        type="button"
        onClick={() => {
          if (lenis) lenis.scrollTo(0, { duration: 1.6 });
          else window.scrollTo({ top: 0 });
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
        className="label flex size-24 items-center justify-center rounded-full border border-line-strong text-frost! transition-colors duration-300 hover:border-heat hover:bg-heat hover:text-ink!"
      >
        Top ↑
      </button>
    </Magnetic>
  );
}
