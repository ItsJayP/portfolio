import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/ui/LocalTime";
import { RollText } from "@/components/ui/RollText";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.shortName} — ${site.availability.toLowerCase()}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader eyebrow="Contact" title="Let's talk">
        Hiring for a software engineering role, or want to talk shop? Email is fastest — the form works too.
      </PageHeader>

      <section aria-label="Contact details and form" className="container-x pb-[clamp(6rem,14vw,12rem)]">
        <div className="grid gap-16 border-t border-line pt-12 lg:grid-cols-12">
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
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="label mb-6">Or send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
