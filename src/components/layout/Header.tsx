"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { gsap, useGSAP, ScrollTrigger, MQ } from "@/lib/gsap";
import { RollText } from "@/components/ui/RollText";
import { Magnetic } from "@/components/motion/Magnetic";
import { useLenis } from "@/components/motion/SmoothScroll";
import { AnchorLink } from "@/components/motion/AnchorLink";

export function Header() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  // Scroll-spy: the nav dot follows whichever home section crosses the middle of the viewport.
  useEffect(() => {
    if (pathname !== "/") return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setSection([...nav].reverse().find((n) => visible.has(n.id))?.id ?? null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const n of nav) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);
  // Case studies live under /work, so "Work" stays lit while reading one.
  const activeId = pathname === "/" ? section : pathname.startsWith("/work/") ? "work" : null;

  // Once the page scrolls, the bar gets a frosted backing so it never collides with content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide on scroll down, reveal on scroll up — keeps the stage clear for the work.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 120;
          gsap.to(bar.current, { yPercent: hide ? -110 : 0, duration: 0.6, ease: "expo.out", overwrite: true });
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  });

  // Mobile menu: animate links in, lock scroll, close on Escape, restore focus.
  useGSAP(
    () => {
      if (!menu.current) return;
      const links = menu.current.querySelectorAll("[data-menu-item]");
      if (open) {
        gsap.set(menu.current, { display: "flex" });
        gsap.fromTo(
          menu.current,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" },
        );
        gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 1, delay: 0.3, stagger: 0.06 });
      } else {
        gsap.to(menu.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.6,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(menu.current, { display: "none" });
          },
        });
      }
    },
    { dependencies: [open] },
  );

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const btn = toggle.current;
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open, lenis]);

  // Close the menu when the route changes.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header style={{ viewTransitionName: "site-header" }} className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="label absolute top-2 left-2 z-10 -translate-y-20 bg-heat px-3 py-2 text-ink! focus:translate-y-0"
      >
        Skip to content
      </a>

      <div
        ref={bar}
        className={`transition-[background-color,backdrop-filter,border-color] duration-500 ${scrolled && !open ? "border-b border-line bg-ink/75 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <AnchorLink href="/" className="group flex items-baseline gap-3" aria-label={`${site.shortName} — home`}>
            <span className="text-lg font-semibold tracking-[-0.04em]">
              <RollText>Jay Patel</RollText>
            </span>
            <span className="label hidden sm:inline">Portfolio ’26</span>
          </AnchorLink>

          <div className="hidden items-center gap-2 md:flex">
            <span className="label mr-6 hidden items-center gap-2 lg:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-heat opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-heat" />
              </span>
              {site.availabilityShort}
            </span>
            <nav aria-label="Primary">
              <ul className="flex items-center gap-1">
                {nav.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <li key={item.href}>
                      <Magnetic strength={0.25}>
                        <AnchorLink
                          href={item.href}
                          aria-current={active ? "location" : undefined}
                          className="group relative block px-3 py-2 text-sm"
                        >
                          <RollText>{item.label}</RollText>
                          <span
                            className={`absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-heat transition-transform duration-500 ease-expo ${active ? "scale-100" : "scale-0"}`}
                          />
                        </AnchorLink>
                      </Magnetic>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <button
            ref={toggle}
            type="button"
            className="group relative z-10 flex h-10 items-center gap-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="label text-frost!">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-2.5 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-full bg-frost transition-transform duration-500 ease-expo ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-frost transition-transform duration-500 ease-expo ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={menu}
        id="mobile-menu"
        className="fixed inset-0 hidden flex-col justify-between bg-ink-2 px-[var(--gutter)] pt-28 pb-10 md:hidden"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile">
          <ul className="space-y-2">
            {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <AnchorLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  data-menu-item
                  className="flex items-baseline gap-4 text-[clamp(3rem,14vw,5rem)] leading-[1] font-medium tracking-[-0.05em]"
                >
                  <span className="label">0{i + 1}</span>
                  {item.label}
                </AnchorLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="label flex flex-col gap-2">
          <a href={`mailto:${site.email}`} className="text-frost!">
            {site.email}
          </a>
          <span>{site.availability}</span>
        </div>
      </div>
    </header>
  );
}
