import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorkIndex } from "@/components/work/WorkIndex";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in full-stack engineering: a Government of Canada AI hub, an AI course platform, a generative-AI SaaS and a 3D product customizer.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageTransition>
      <PageHeader eyebrow={`Index — ${projects.length} projects`} title="Work">
        Production work and the projects that taught me how to ship. Each one has a case study: the problem,
        the architecture, what broke and what I&apos;d do differently.
      </PageHeader>
      <section aria-label="All projects" className="container-x pb-[clamp(6rem,14vw,12rem)]">
        <WorkIndex projects={projects} />
      </section>
    </PageTransition>
  );
}
