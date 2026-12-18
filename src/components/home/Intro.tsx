import { ScrubWords } from "@/components/motion/ScrubWords";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/site";

/** (01) About — the profile, the story, the facts. Nav target: /#about. */
export function Intro() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="container-x pt-[clamp(6rem,16vw,14rem)] pb-[clamp(2rem,5vw,4rem)] outline-none"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
          <h2 id="about-heading" className="sr-only">
            About Jay
          </h2>
        </div>
        <div className="lg:col-span-9">
          {/* #TODO: Add a hidden layer for caffeine */}
          <ScrubWords className="text-[length:var(--text-lead)] leading-[1.12] tracking-[-0.03em] text-balance">
            Computer Science at the University of Saskatchewan, graduating December 2026. A year shipping
            production React and Django REST at CanAI Garage, a Government of Canada AI hub. I like to read books,
            listen to music, play video games and challenge myself to create creative solutions.
          </ScrubWords>

          <div className="mt-14 grid gap-8 text-lg leading-relaxed text-frost/80 md:grid-cols-2">
            <p>
              What keeps me in this field is the moment a whole system clicks — a schema that makes the queries
              obvious, an API that&apos;s hard to misuse, an interface that gets out of the way. At CanAI Garage
              that meant React front ends, Django REST Framework APIs, production deploys and the code reviews in
              between.
            </p>
            <p>
              Before that, years on the floor at The Home Depot taught me the other half of the job — listening to
              what someone actually needs, then translating it into something concrete. It turns out that&apos;s
              most of software engineering too.
            </p>
          </div>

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
        </div>
      </div>
    </section>
  );
}
