"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";
import { scrollToSection } from "@/lib/scroll-to";

/**
 * A Link for "/#section" and "/" targets. On the home page it scrolls in place instead of navigating;
 * from any other page it navigates normally and SmoothScroll picks up the hash on arrival.
 */
export function AnchorLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const lenis = useLenis();

  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const [path, hash] = href.split("#");
        if (path !== "/" && path !== "") return;
        e.preventDefault();
        // Wait a frame so anything that closes on click (the mobile menu) releases the scroll lock first.
        requestAnimationFrame(() => {
          if (scrollToSection(hash || null, lenis)) {
            window.history.replaceState(null, "", hash ? `/#${hash}` : "/");
          }
        });
      }}
    />
  );
}
