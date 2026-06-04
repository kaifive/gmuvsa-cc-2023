"use client";

import { siteConfig } from "@/lib/show-config";
import { smoothScrollToHash } from "@/lib/smooth-scroll";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-silver/10 bg-void">
      {/* Decorative top hairline echo */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver/30 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20">
        <button
          type="button"
          onClick={() => smoothScrollToHash("#top")}
          aria-label="Back to top"
          className="cursor-pointer transition hover:opacity-80"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Grown UP"
            className="h-24 w-auto opacity-90 sm:h-32"
          />
        </button>

        <div className="flex items-center gap-3 text-silver/60">
          <span aria-hidden className="hairline w-20" />
          <span className="text-sm">✦</span>
          <span aria-hidden className="hairline w-20" />
        </div>

        <p className="max-w-md text-center text-xs leading-relaxed text-silver-dim">
          A {siteConfig.org} production.
        </p>
      </div>
    </footer>
  );
}
