import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content in this. On client navigation React calls
 * document.startViewTransition(); the browser snapshots old/new pages and we animate the
 * snapshots in CSS (globals.css → .page-out / .page-in). Zero runtime JS for the animation itself.
 * Browsers without the View Transitions API simply swap pages instantly.
 *
 * It must live in page.tsx (not layout.tsx): layouts persist, so enter/exit would never fire.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main id="main" tabIndex={-1} className="relative outline-none">
        {children}
      </main>
    </ViewTransition>
  );
}
