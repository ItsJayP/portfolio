import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/lib/site";
import { Marquee } from "@/components/motion/Marquee";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/ui/LocalTime";
import { RollText } from "@/components/ui/RollText";
import { ContactForm } from "@/components/contact/ContactForm";

// Drop your résumé at public/resume.pdf and the download button appears automatically.
const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const lookingFor = [
  ["Role", "Full-time software engineer — full-stack, or product-focused front-end / back-end."],
  ["Start", "January 2027."],
  // TODO: confirm location preferences.
  ["Where", "Saskatoon, remote within Canada, or open to relocating for the right team."],
  ["Team", "People who review code carefully, ship often and care how the product feels."],
] as const;

/** (05) Contact — what I'm looking for, how to reach me, and the form. Nav target: /#contact. */
export function Contact() {
  const ticker = ["Open to full-time roles", "From January 2027", `Based in ${site.location.city}`, "Full-stack · React · Django"];
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative overflow-hidden pt-16 outline-none"
    >
      <Marquee duration={40} className="border-y border-line py-5">
        {ticker.map((t) => (
          <span key={t} className="flex items-center text-[clamp(1.25rem,2.5vw,2rem)] tracking-[-0.03em] whitespace-nowrap">
            <span className="px-8">{t}</span>
            <span aria-hidden="true" className="text-heat">
              ✳
            </span>
          </span>
        ))}
      </Marquee>

      <div className="container-x pt-[clamp(6rem,14vw,12rem)] pb-[clamp(6rem,14vw,12rem)]">
        <SectionLabel index="05">Contact</SectionLabel>
        <SplitReveal as="h2" id="contact-heading" className="display-tight mt-8 text-[length:var(--text-mega)] font-semibold">
          Let&apos;s build <em className="font-serif font-normal tracking-[-0.02em] text-heat">something</em> worth
          shipping.
        </SplitReveal>

        <div className="mt-[clamp(4rem,9vw,7rem)] grid gap-10 lg:grid-cols-12">
          <h3 className="label lg:col-span-4">What I&apos;m looking for</h3>
          <dl className="lg:col-span-8">
            {lookingFor.map(([k, v]) => (
              <div key={k} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[10rem_1fr]">
                <dt className="label pt-1">{k}</dt>
                <dd className="text-[clamp(1.125rem,1.8vw,1.5rem)] leading-snug tracking-[-0.02em]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-[clamp(4rem,9vw,7rem)] grid gap-16 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-5">
            <div>
              <p className="label mb-4">Email</p>
              <CopyEmail />
            </div>
            <div>
              <p className="label mb-4">Elsewhere</p>
              <ul className="space-y-2 text-lg">
                <li>
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="group">
                    <RollText>LinkedIn ↗</RollText>
                  </a>
                </li>
                <li>
                  <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="group">
                    <RollText>GitHub ↗</RollText>
                  </a>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="label mb-2">Status</p>
                <p className="text-sm">{site.availability}</p>
              </div>
              <div>
                <p className="label mb-2">Local time</p>
                <LocalTime className="text-sm tabular-nums" />
              </div>
            </div>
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
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="label mb-6">Or send a message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
