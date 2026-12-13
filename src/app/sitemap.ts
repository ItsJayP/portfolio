import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  // Everything but the case studies lives on one scrolling page.
  const pages = [{ url: site.url, changeFrequency: "monthly" as const, priority: 1 }];
  const cases = projects.map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));
  return [...pages, ...cases];
}
