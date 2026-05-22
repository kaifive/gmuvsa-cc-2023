"use client";

import { motion } from "framer-motion";
import { Play, Film, MapPin, Calendar } from "lucide-react";
import { siteConfig } from "@/lib/show-config";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-mystic-aura grain"
    >
      {/* Poster as a faint background watermark, far left/right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.18] mix-blend-luminosity"
        style={{ backgroundImage: "url(/poster.svg)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/60 via-void/30 to-void"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-28 pb-20 md:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Left column: copy + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-silver">
            {siteConfig.tagline}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-chrome block">{siteConfig.shortTitle}</span>
            <span className="mt-3 block text-base font-medium uppercase tracking-[0.32em] text-silver-dim sm:text-lg">
              {siteConfig.subtitle}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-parchment/80 sm:text-lg">
            A fantasy-adventure stage production by the {siteConfig.orgShort}.
            The grown-up Russell, Boo, and Raya quest across Vietnam to assemble
            a mythic suit of armor — and stop an evil Jack-Jack from destroying
            the wilderness.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-silver">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-mist" />
              {siteConfig.showDate}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-jade" />
              {siteConfig.venue} · {siteConfig.venueCity}
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#watch"
              className="group inline-flex items-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-semibold text-void shadow-[0_0_40px_-8px_rgba(212,207,196,0.6)] transition hover:bg-mist hover:text-void"
            >
              <Play className="h-4 w-4 transition group-hover:scale-110" fill="currentColor" />
              Watch the Trailer
            </a>
            <a
              href="#watch-full"
              className="group inline-flex items-center gap-2 rounded-full border border-silver/30 bg-void/40 px-7 py-3.5 text-sm font-semibold text-bone backdrop-blur-sm transition hover:border-jade hover:bg-jade/10"
            >
              <Film className="h-4 w-4 transition group-hover:scale-110" />
              Watch the Full Show
            </a>
          </div>
        </motion.div>

        {/* Right column: poster card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm md:max-w-none"
        >
          <div className="absolute -inset-6 -z-10 rounded-2xl bg-gradient-to-br from-mist/30 via-transparent to-jade/30 opacity-70 blur-2xl" />
          <div className="overflow-hidden rounded-xl border border-silver/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/poster.svg"
              alt={`Official poster for ${siteConfig.title}`}
              className="block h-auto w-full"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-transparent via-silver to-transparent" />
      </div>
    </section>
  );
}
