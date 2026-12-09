import { ogCard, ogSize } from "@/lib/og/card";
import { site } from "@/lib/site";

export const alt = `${site.shortName} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: site.role, title: site.shortName, footer: site.availability });
}
