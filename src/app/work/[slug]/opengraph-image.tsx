import { ogCard, ogSize } from "@/lib/og/card";
import { getProject, projects } from "@/lib/projects";

export const alt = "Case study — Jay Patel";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return ogCard({ eyebrow: `Case study · ${p?.category ?? ""}`, title: p?.title ?? "Case study", footer: p?.stack.slice(0, 4).join(" · ") ?? "" });
}
