"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny external store: "has the intro (preloader) finished?"
 * The hero waits on this so its entrance plays as the preloader leaves, not underneath it.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}
