/** Mono index label used to open every section: "(02) — Selected work". */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="label flex items-center gap-3">
      <span className="text-heat">({index})</span>
      <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
      {children}
    </p>
  );
}
