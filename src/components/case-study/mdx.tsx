import type { ReactNode } from "react";

/**
 * Components available inside every case-study MDX file (registered in src/mdx-components.tsx).
 */

/** Section opener with an index: <Section n="02" title="Approach">…</Section> */
export function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <div className="md:col-span-4">
        <p className="label mb-3 text-heat!">({n})</p>
        <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.95] font-semibold tracking-[-0.04em]">{title}</h2>
      </div>
      <div className="case-prose md:col-span-8">{children}</div>
    </section>
  );
}

/** Architecture flow: <Flow steps={["Browser", "Next.js", "Prisma", "MySQL"]} side={["Stripe", "Mux"]} /> */
export function Flow({ steps, side, caption }: { steps: string[]; side?: string[]; caption?: string }) {
  return (
    <figure className="not-prose my-10 border border-line bg-ink-2 p-6 md:p-8">
      <ol className="flex flex-col gap-3 font-mono text-xs text-frost md:flex-row md:flex-wrap md:items-center">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="border border-line-strong bg-ink px-3 py-2">{s}</span>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="text-heat">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {side && (
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5 font-mono text-xs">
          <span className="label mr-2">Services</span>
          {side.map((s) => (
            <span key={s} className="border border-line px-2.5 py-1.5 text-mist">
              {s}
            </span>
          ))}
        </div>
      )}
      {caption && <figcaption className="label mt-5">{caption}</figcaption>}
    </figure>
  );
}

/** Pull-out note. */
export function Callout({ children, label = "Note" }: { children: ReactNode; label?: string }) {
  return (
    <aside className="my-8 border-l-2 border-heat bg-ink-2 py-5 pr-5 pl-6">
      <p className="label mb-2 text-heat!">{label}</p>
      <div className="text-frost/90 [&>p]:m-0">{children}</div>
    </aside>
  );
}

/** Key/value facts, e.g. stack decisions. */
export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="my-8 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k} className="bg-ink p-5">
          <dt className="label mb-2">{k}</dt>
          <dd className="text-sm leading-relaxed text-frost/90">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A note to yourself. Rendered in `next dev` only — never in production — so you can see
 * exactly what's left to fill in without shipping placeholders.
 */
export function Todo({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="my-6 border border-dashed border-heat/70 p-4 font-mono text-xs text-heat">
      <strong>TODO (dev only):</strong> {children}
    </div>
  );
}
