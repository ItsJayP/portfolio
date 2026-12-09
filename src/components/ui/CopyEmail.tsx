"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Email link + one-click copy, with a polite live-region announcement for screen readers. */
export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`mailto:${site.email}`} className="link-draw text-[clamp(1.1rem,2vw,1.5rem)] tracking-[-0.02em]">
        {site.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="label rounded-full border border-line-strong px-4 py-2 text-frost! transition-colors duration-300 hover:border-frost"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
