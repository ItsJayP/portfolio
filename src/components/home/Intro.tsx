import Link from "next/link";
import { ScrubWords } from "@/components/motion/ScrubWords";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Magnetic } from "@/components/motion/Magnetic";
import { RollText } from "@/components/ui/RollText";
import { site } from "@/lib/site";

export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="container-x pt-[clamp(6rem,16vw,14rem)] pb-[clamp(2rem,5vw,4rem)]">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="01">Profile</SectionLabel>
          <h2 id="intro-heading" className="sr-only">
            About Jay
          </h2>
        </div>
        <div className="lg:col-span-9">
          <ScrubWords className="text-[length:var(--text-lead)] leading-[1.12] tracking-[-0.03em] text-balance">
            Computer Science at the University of Saskatchewan, graduating December 2026. A year shipping
            production React and Django REST at CanAI Garage, a Government of Canada AI hub. I like APIs that are
            boring to operate and interfaces that feel effortless.
          </ScrubWords>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
            {[
              ["Degree", "B.Sc. CS · Math minor"],
              ["Graduating", site.education.graduation],
              ["Most recent", "CanAI Garage"],
              ["Based in", `${site.location.city}, ${site.location.region}`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label mb-2">{k}</dt>
                <dd className="text-sm">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12">
            <Magnetic>
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-6 py-3 text-sm transition-colors duration-300 hover:border-frost"
              >
                <RollText>More about me</RollText>
                <span aria-hidden="true">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
