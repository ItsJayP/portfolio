import type Lenis from "lenis";

/**
 * Scroll to a home-page section (or the top when `id` is null).
 * Lenis glides there; without it (reduced motion) the jump is instant.
 * Focus moves to the section so keyboard and screen-reader users land where they asked to go.
 */
export function scrollToSection(id: string | null, lenis: Lenis | null, immediate = false) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  if (lenis) {
    // Lenis caches the page height and clamps to it; re-measure so a freshly added pin spacer counts.
    lenis.resize();
    lenis.scrollTo(el ?? 0, { immediate, force: true, duration: 1.4 });
  } else if (el) {
    el.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  el?.focus({ preventScroll: true });
  return true;
}
