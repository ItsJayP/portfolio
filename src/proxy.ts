import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/lib/projects";

const slugs = new Set(projects.map((p) => p.slug));

/**
 * Case-study pages stream their content, and with Cache Components a 404 decided inside the page
 * still goes out with a 200 status. Unknown slugs are rejected here instead, before the response
 * starts: rewriting to a path that has no route renders the site's 404 page with a real 404 status.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  // Files in public/work (the cover images, e.g. /work/genius.png) share this path; leave them alone.
  if (slug.includes(".")) return;
  if (!slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_case-study-not-found", request.url));
  }
}

// One segment only, so /work/<slug>/opengraph-image and other assets never pass through here.
export const config = { matcher: "/work/:slug" };
