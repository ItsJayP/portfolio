import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectMedia } from "@/components/work/ProjectMedia";

/** Full-width "next case" link — keeps people moving through the work instead of bouncing. */
export function NextProject({ project }: { project: Project }) {
  return (
    <section aria-label="Next project" className="border-t border-line">
      <Link prefetch href={`/work/${project.slug}`} className="group container-x grid items-center gap-10 py-20 md:grid-cols-12" data-cursor="Next">
        <div className="md:col-span-7">
          <p className="label mb-6">Next case study</p>
          <p className="display-tight text-[length:var(--text-mega)] font-semibold transition-colors duration-500 group-hover:text-heat">
            {project.title}
          </p>
        </div>
        <div className="overflow-hidden md:col-span-5">
          <div className="translate-y-6 opacity-70 transition-[translate,opacity] duration-700 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
            <ProjectMedia project={project} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[16/10]" />
          </div>
        </div>
      </Link>
    </section>
  );
}
