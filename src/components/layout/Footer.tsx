import { AnchorLink } from "@/components/motion/AnchorLink";
import { site, nav } from "@/lib/site";
import { LocalTime } from "@/components/ui/LocalTime";
import { RollText } from "@/components/ui/RollText";
import { BackToTop } from "@/components/ui/BackToTop";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-x grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-4">Say hello</p>
          <a
            href={`mailto:${site.email}`}
            className="link-draw text-[clamp(1.25rem,2.4vw,2rem)] tracking-[-0.03em]"
            data-cursor="Email"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="label mb-4">Index</p>
          <ul className="space-y-1.5">
            {[{ href: "/", label: "Home" }, ...nav].map((n) => (
              <li key={n.href}>
                <AnchorLink href={n.href} className="group text-sm">
                  <RollText>{n.label}</RollText>
                </AnchorLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="label mb-4">Elsewhere</p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="group">
                <RollText>GitHub ↗</RollText>
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="group">
                <RollText>LinkedIn ↗</RollText>
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-3 lg:items-end">
          <div className="lg:text-right">
            <p className="label mb-4">Local time</p>
            <LocalTime className="text-sm tabular-nums" />
            <p className="mt-1 text-sm text-mist">
              {site.location.city}, {site.location.region}
            </p>
          </div>
          <BackToTop />
        </div>
      </div>

      {/* Oversized wordmark, cropped by the viewport edge — editorial sign-off. */}
      <div aria-hidden="true" className="pointer-events-none container-x select-none">
        <svg viewBox="0 0 1000 190" className="-mb-[2%] block w-full">
          <text
            x="0"
            y="168"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="var(--ink-3)"
            style={{ font: "600 220px var(--font-geist-sans)", letterSpacing: "-0.06em" }}
          >
            Jay Patel
          </text>
        </svg>
      </div>

      <div className="container-x label flex flex-wrap justify-between gap-4 border-t border-line py-5">
        <span>© 2026 {site.name}</span>
        <span>Built with Next.js, GSAP &amp; raw WebGL</span>
      </div>
    </footer>
  );
}
