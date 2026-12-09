import Link from "next/link";
import { site } from "@/lib/site";
import { Marquee } from "@/components/motion/Marquee";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function ContactCTA() {
  const items = ["Open to full-time roles", "From January 2027", `Based in ${site.location.city}`, "Full-stack · React · Django"];
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden pt-16">
      <Marquee duration={40} className="border-y border-line py-5">
        {items.map((t) => (
          <span key={t} className="flex items-center text-[clamp(1.25rem,2.5vw,2rem)] tracking-[-0.03em] whitespace-nowrap">
            <span className="px-8">{t}</span>
            <span aria-hidden="true" className="text-heat">
              ✳
            </span>
          </span>
        ))}
      </Marquee>

      <div className="container-x grid items-end gap-12 py-[clamp(6rem,14vw,12rem)] lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SplitReveal as="h2" id="cta-heading" className="display-tight text-[length:var(--text-mega)] font-semibold">
            Let&apos;s build <em className="font-serif font-normal tracking-[-0.02em] text-heat">something</em> worth
              shipping.
          </SplitReveal>
          <div className="mt-10">
            <CopyEmail />
          </div>
        </div>
        <div className="flex lg:col-span-4 lg:justify-end">
          <Magnetic strength={0.4}>
            <Link
              href="/contact"
              className="group flex size-44 items-center justify-center rounded-full bg-heat text-center text-ink transition-transform duration-500 ease-expo hover:scale-105 md:size-52"
              data-cursor=""
            >
              <span className="text-lg leading-tight font-medium tracking-[-0.02em]">
                Get in
                <br />
                touch →
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
