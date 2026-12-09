import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { Experience } from "@/components/home/Experience";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ScrubWords } from "@/components/motion/ScrubWords";
import { Magnetic } from "@/components/motion/Magnetic";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.shortName}: Computer Science at the University of Saskatchewan (Dec 2026), full-stack intern at CanAI Garage, looking for a full-time software engineering role from January 2027.`,
  alternates: { canonical: "/about" },
};

// Drop your résumé at public/resume.pdf and the download button appears automatically.
const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const lookingFor = [
  ["Role", "Full-time software engineer — full-stack, or product-focused front-end / back-end."],
  ["Start", "January 2027."],
  // TODO: confirm location preferences.
  ["Where", "Saskatoon, remote within Canada, or open to relocating for the right team."],
  ["Team", "People who review code carefully, ship often and care how the product feels."],
] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader eyebrow="About" title="The long version">
        Full-stack engineer, Computer Science graduate (December 2026), most recently at CanAI Garage.
      </PageHeader>

      <section aria-labelledby="story-heading" className="container-x py-[clamp(4rem,10vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="01">Story</SectionLabel>
            <h2 id="story-heading" className="sr-only">
              Story
            </h2>
          </div>
          <div className="space-y-10 lg:col-span-9">
            {/* TODO: rewrite in your own voice — this is a factual first draft. */}
            <ScrubWords className="text-[length:var(--text-lead)] leading-[1.15] tracking-[-0.03em]">
              I study Computer Science with a minor in Mathematics at the University of Saskatchewan. What keeps me
              here is the moment a whole system clicks — a schema that makes the queries obvious, an API that&apos;s
              hard to misuse, an interface that gets out of the way.
            </ScrubWords>
            <div className="grid gap-8 text-lg leading-relaxed text-frost/80 md:grid-cols-2">
              <p>
                At CanAI Garage, a Government of Canada AI innovation hub, I spent a year as a full-stack developer
                intern: React front ends, Django REST Framework APIs, production deploys and the code reviews in
                between.
              </p>
              <p>
                Before that, years on the floor at The Home Depot taught me the other half of the job — listening to
                what someone actually needs, then translating it into something concrete. It turns out that&apos;s
                most of software engineering too.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Experience index="02" showLink={false} />

      <section aria-labelledby="edu-heading" className="container-x py-[clamp(3rem,8vw,6rem)]">
        <div className="grid gap-4 border-y border-line py-10 md:grid-cols-12 md:gap-8">
          <p className="label md:col-span-3">Graduating {site.education.graduation}</p>
          <div className="md:col-span-9">
            <h2 id="edu-heading" className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-medium tracking-[-0.04em]">
              {site.education.school}
            </h2>
            <p className="mt-2 text-mist">{site.education.degree}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="looking-heading" className="container-x py-[clamp(4rem,10vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="03">Next</SectionLabel>
            <SplitReveal as="h2" id="looking-heading" className="mt-8 text-[length:var(--text-h2)] leading-[0.95] font-semibold tracking-[-0.045em]">
              What I&apos;m <em className="font-serif font-normal tracking-normal text-heat">looking for</em>
            </SplitReveal>
          </div>
          <dl className="lg:col-span-8">
            {lookingFor.map(([k, v]) => (
              <div key={k} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[10rem_1fr]">
                <dt className="label pt-1">{k}</dt>
                <dd className="text-[clamp(1.125rem,1.8vw,1.5rem)] leading-snug tracking-[-0.02em]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          {hasResume && (
            <Magnetic>
              <a
                href="/resume.pdf"
                download="Jay-Patel-Resume.pdf"
                className="inline-flex items-center gap-3 rounded-full bg-heat px-7 py-4 font-medium text-ink transition-transform duration-500 ease-expo hover:scale-105"
              >
                Download résumé <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
          )}
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 rounded-full border border-line-strong px-7 py-4 transition-colors duration-300 hover:border-frost"
            >
              Email me <span aria-hidden="true">→</span>
            </a>
          </Magnetic>
        </div>
      </section>
    </PageTransition>
  );
}
