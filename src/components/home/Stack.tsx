import { stack } from "@/lib/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitReveal } from "@/components/motion/SplitReveal";

/** Typographic toolkit list — no logo soup. Each row is a group; items warm up on hover. */
export function Stack() {
  return (
    <section aria-labelledby="stack-heading" className="container-x pt-[clamp(6rem,14vw,12rem)] pb-[clamp(3rem,7vw,6rem)]">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="03">Toolkit</SectionLabel>
          <SplitReveal as="h2" id="stack-heading" className="mt-8 text-[length:var(--text-h2)] leading-[0.95] font-semibold tracking-[-0.045em]">
            Tools I reach for <em className="font-serif font-normal tracking-normal">daily</em>
          </SplitReveal>
        </div>

        <ul className="lg:col-span-8">
          {stack.map((row) => (
            <li
              key={row.group}
              className="grid gap-3 border-t border-line py-6 last:border-b sm:grid-cols-[10rem_1fr] sm:items-baseline"
            >
              <span className="label">{row.group}</span>
              <ul className="flex flex-wrap gap-x-1 text-[clamp(1.25rem,2.3vw,2rem)] leading-tight tracking-[-0.03em]">
                {row.items.map((item, i) => (
                  <li key={item} className="text-frost/85 transition-colors duration-300 hover:text-heat">
                    {item}
                    {i < row.items.length - 1 && (
                      <span aria-hidden="true" className="text-mist/50">
                        {" "}
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
