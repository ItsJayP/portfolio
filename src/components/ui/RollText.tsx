/**
 * Hover micro-interaction: the label rolls up and an identical copy rolls in from below.
 * Pure CSS (group-hover / group-focus-visible), so it costs nothing and works without JS.
 * Put `group` on the interactive parent.
 */
export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className ?? ""}`}>
      <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      >
        {children}
      </span>
    </span>
  );
}
