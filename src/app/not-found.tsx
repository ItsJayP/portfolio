import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundDigits, RequestedPath } from "@/components/ui/NotFoundDigits";
import { Magnetic } from "@/components/motion/Magnetic";

export const metadata: Metadata = {
  title: "404 — Page melted",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="container-x flex min-h-[100svh] flex-col justify-center pt-[var(--header-h)] outline-none">
      <p className="label mb-6 font-mono">
        <span className="text-heat">GET</span> <RequestedPath /> <span className="text-heat">→</span> 404 Not Found
      </p>
      <h1 className="sr-only">Page not found</h1>
      <NotFoundDigits />
      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <p className="max-w-md text-[clamp(1.25rem,2vw,1.75rem)] leading-snug tracking-[-0.03em] md:col-span-6">
          This page thawed and ran off. <em className="font-serif text-heat">Unlike my APIs,</em> it didn&apos;t
          return a helpful error body — so here&apos;s one.
        </p>
        <div className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end">
          <Magnetic>
            <Link href="/" className="inline-flex rounded-full bg-heat px-7 py-4 font-medium text-ink">
              Back to home
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/#work" className="inline-flex rounded-full border border-line-strong px-7 py-4 hover:border-frost">
              See the work
            </Link>
          </Magnetic>
        </div>
      </div>
    </main>
  );
}
