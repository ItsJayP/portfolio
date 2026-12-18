import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Section, Flow, Callout, Facts, Todo, Examples, Example, Outcomes } from "@/components/case-study/mdx";

// Required by @next/mdx in the App Router. Maps markdown elements + custom components.
const components: MDXComponents = {
  Section,
  Flow,
  Callout,
  Facts,
  Todo,
  Examples,
  Example,
  Outcomes,
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className="link-draw text-frost" {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className="link-draw text-frost" {...props}>
        {children}
      </a>
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
