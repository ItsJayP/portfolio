import Link from "next/link";
import { experience } from "@/lib/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { RollText } from "@/components/ui/RollText";

export function Experience({ index = "04", showLink = true }: { index?: string; showLink?: boolean }) {
  return (
    <section aria-labelledby="exp-heading" className="container-x py-[clamp(5rem,12vw,10rem)]">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index={index}>Experience</SectionLabel>
          <SplitReveal as="h2" id="exp-heading" className="mt-8 text-[length:var(--text-h2)] leading-[0.95] font-semibold tracking-[-0.045em]">
            Where I&apos;ve worked
          </SplitReveal>
        </div>
        {showLink && (
          <Link href="/about" className="group label text-frost!">
            <RollText>Full story →</RollText>
          </Link>
        )}
      </div>

      <ol>
        {experience.map((role) => (
          <li
            key={role.org}
            className="group relative grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8"
          >
            {/* Hover: a surface sweeps up from the bottom of the row. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink-2 transition-transform duration-700 ease-expo group-hover:scale-y-100"
            />
            <p className="label md:col-span-3">{role.period}</p>
            <div className="md:col-span-5">
              <h3 className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-medium tracking-[-0.04em]">
                {role.org}
              </h3>
              <p className="mt-2 text-mist">{role.title}</p>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-frost/85 md:col-span-4">
              {role.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-heat" />
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
