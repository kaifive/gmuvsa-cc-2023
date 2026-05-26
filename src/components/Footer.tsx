"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/show-config";
import { smoothScrollToHash } from "@/lib/smooth-scroll";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-silver/10 bg-void">
      {/* Decorative top hairline echo */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver/30 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Grown UP"
          className="h-24 w-auto opacity-90 sm:h-32"
        />

        <div className="flex flex-col items-center gap-3 text-center">
          <p className="font-editorial text-base italic text-silver sm:text-lg">
            {siteConfig.showDate}
          </p>
          <p className="text-sm tracking-wide text-silver-dim">
            {siteConfig.venue} · {siteConfig.venueCity}
          </p>
        </div>

        <div className="flex items-center gap-3 text-silver/60">
          <span aria-hidden className="hairline w-20" />
          <span className="text-sm">✦</span>
          <span aria-hidden className="hairline w-20" />
        </div>

        <p className="max-w-md text-center text-xs leading-relaxed text-silver-dim">
          A {siteConfig.org} production.
          <br />
          This site is a commemorative archive.
        </p>

        <button
          type="button"
          onClick={() => smoothScrollToHash("#top")}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-silver/20 px-5 py-2 text-xs uppercase tracking-[0.28em] text-silver transition hover:border-mist hover:text-bone"
        >
          <ArrowUp className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5" strokeWidth={1.75} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
