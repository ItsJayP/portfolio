import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectMedia } from "@/components/work/ProjectMedia";
import { NextProject } from "@/components/case-study/NextProject";
import { RollText } from "@/components/ui/RollText";
import { projects, getProject, getNextProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", title: `${project.title} — Case study`, description: project.summary },
  };
}

/**
 * The page itself never reads the URL, so its shell is shared by every case study and prefetches instantly.
 * The slug-specific part sits behind <Suspense>; it is cached, so links with `prefetch` resolve it before the click.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <Suspense fallback={<div className="min-h-svh" aria-hidden="true" />}>
        <CaseStudyFromParams params={params} />
      </Suspense>
    </PageTransition>
  );
}

async function CaseStudyFromParams({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <CaseStudy slug={slug} />;
}

async function CaseStudy({ slug }: { slug: string }) {
  "use cache";
  const project = getProject(slug)!;
  // Each case study body is an MDX file with the same slug.
  const { default: Body } = await import(`@/content/work/${project.slug}.mdx`);
  const next = getNextProject(project.slug);

  return (
    <>
      <article>
        <PageHeader eyebrow={project.category} title={project.title}>
          {project.summary}
        </PageHeader>

        <div className="container-x">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line py-8 md:grid-cols-4">
            <div>
              <dt className="label mb-2">Role</dt>
              <dd className="text-sm">{project.role}</dd>
            </div>
            <div>
              <dt className="label mb-2">Year</dt>
              <dd className="text-sm">{project.year}</dd>
            </div>
            <div>
              <dt className="label mb-2">Stack</dt>
              <dd className="text-sm leading-relaxed">{project.stack.join(", ")}</dd>
            </div>
            <div>
              <dt className="label mb-2">Links</dt>
              <dd className="flex flex-col gap-1 text-sm">
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="group w-fit">
                    <RollText>Live site ↗</RollText>
                  </a>
                )}
                {project.links.repo && (
                  <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="group w-fit">
                    <RollText>Source ↗</RollText>
                  </a>
                )}
                {!project.links.live && !project.links.repo && <span className="text-mist">Internal — under NDA</span>}
              </dd>
            </div>
          </dl>

          <ProjectMedia project={project} sizes="100vw" priority className="aspect-[16/10] w-full md:aspect-[16/8]" />

          <div className="pt-6 pb-16">
            <Body />
          </div>

          <Link href="/#work" className="group label inline-block pb-16 text-frost!">
            <RollText>← All work</RollText>
          </Link>
        </div>
      </article>

      <NextProject project={next} />
    </>
  );
}
