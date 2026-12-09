import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/lib/projects";

/**
 * Project image (or typographic cover) with a shared-element name, so it morphs from the card
 * into the case-study hero during navigation. Keep `name` identical on both ends.
 */
export function ProjectMedia({
  project,
  sizes,
  priority = false,
  className = "",
  morph = true,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
  morph?: boolean;
}) {
  const media = (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      {project.cover ? (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top grayscale-[0.7] transition-[filter,scale] duration-700 ease-expo group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
      ) : (
        <TypographicCover project={project} />
      )}
    </div>
  );

  if (!morph) return media;
  return (
    <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
      {media}
    </ViewTransition>
  );
}

/** Cover for work that can't be screenshotted (NDA / internal): an architecture sketch. */
function TypographicCover({ project }: { project: Project }) {
  const nodes = ["React / Next.js", "Django REST", "AI services"];
  return (
    <div
      role="img"
      aria-label={`${project.title}: architecture sketch — React front end, Django REST API, AI services.`}
      className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:48px_48px] p-[6%] transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
    >
      <span className="label">Internal · under NDA</span>
      <div className="flex flex-wrap items-center gap-3 font-mono text-[clamp(0.65rem,1vw,0.85rem)] text-frost">
        {nodes.map((n, i) => (
          <span key={n} className="flex items-center gap-3">
            <span className="border border-line-strong bg-ink px-3 py-2 transition-colors duration-500 group-hover:border-heat">
              {n}
            </span>
            {i < nodes.length - 1 && <span className="text-heat">→</span>}
          </span>
        ))}
      </div>
      <span className="text-[clamp(3rem,9vw,8rem)] leading-[0.8] font-semibold tracking-[-0.06em]">
        {project.title.split(" ")[0]}
        <span className="text-heat">.</span>
      </span>
    </div>
  );
}
