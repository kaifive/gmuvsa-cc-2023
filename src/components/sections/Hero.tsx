"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
import { Play, Film, MapPin, Calendar, Ticket } from "lucide-react";
import { siteConfig, videos, parseTimestamp, scenes } from "@/lib/show-config";
import { VideoModal } from "@/components/VideoModal";

export function Hero() {
  const [openModal, setOpenModal] = useState<null | "trailer" | "fullShow">(null);

  // Stagger reveal — like a curtain rising
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: EASE },
    },
  };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Subtle atmospheric wash behind hero — keeps the page from feeling flat */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(60% 50% at 18% 30%, rgba(91,160,217,0.10), transparent 70%), radial-gradient(50% 45% at 85% 65%, rgba(76,176,136,0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-24 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-32">
        {/* Left: copy + CTAs */}
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Editorial dateline */}
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-3 font-editorial text-base italic text-silver"
          >
            <span>A GMU VSA Culture Show</span>
            <span aria-hidden className="h-px w-8 bg-silver/40" />
            <span>2023</span>
          </motion.p>

          {/* Logo as H1 — sr-only text keeps it SEO-equivalent to real heading */}
          <motion.h1 variants={item}>
            <span className="sr-only">{siteConfig.title}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              className="block h-auto w-full max-w-[clamp(280px,40vw,560px)]"
            />
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.7] text-parchment/80"
          >
            A fantasy-adventure stage production by the {siteConfig.orgShort}.
            The grown-up Russell, Boo, and Raya quest across Vietnam to assemble
            a mythic suit of armor — and stop an evil Jack-Jack from destroying
            the wilderness.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-silver"
          >
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-mist" strokeWidth={1.5} />
              {siteConfig.showDate}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-jade" strokeWidth={1.5} />
              {siteConfig.venue} · {siteConfig.venueCity}
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <a
              href={siteConfig.eventbriteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-bone px-6 py-3.5 text-sm font-semibold text-void shadow-[0_0_40px_-8px_rgba(212,207,196,0.55)] transition-all duration-300 hover:bg-mist hover:shadow-[0_0_50px_-6px_rgba(91,160,217,0.6)]"
            >
              <Ticket className="h-4 w-4 transition group-hover:rotate-[-12deg]" strokeWidth={1.75} />
              Get Tickets
            </a>
            <button
              type="button"
              onClick={() => setOpenModal("trailer")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-silver/25 bg-void/40 px-6 py-3.5 text-sm font-semibold text-bone backdrop-blur-sm transition-all duration-300 hover:border-mist/70 hover:bg-mist/10"
            >
              <Play className="h-4 w-4 transition group-hover:scale-110" fill="currentColor" />
              Trailer
            </button>
            <button
              type="button"
              onClick={() => setOpenModal("fullShow")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-silver/25 bg-void/40 px-6 py-3.5 text-sm font-semibold text-bone backdrop-blur-sm transition-all duration-300 hover:border-jade/70 hover:bg-jade/10"
            >
              <Film className="h-4 w-4 transition group-hover:scale-110" strokeWidth={1.75} />
              Full Show
            </button>
          </motion.div>
        </motion.div>

        {/* Right: poster card with theatrical frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          className="relative mx-auto w-full max-w-sm md:max-w-none"
        >
          <div className="absolute -inset-8 -z-10 rounded-3xl bg-gradient-to-br from-mist/20 via-transparent to-jade/20 opacity-70 blur-3xl" />
          {/* Decorative corner brackets — playbill / film frame motif */}
          <span aria-hidden className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-silver/40" />
          <span aria-hidden className="absolute -right-3 -top-3 h-6 w-6 border-r border-t border-silver/40" />
          <span aria-hidden className="absolute -left-3 -bottom-3 h-6 w-6 border-l border-b border-silver/40" />
          <span aria-hidden className="absolute -right-3 -bottom-3 h-6 w-6 border-r border-b border-silver/40" />

          <div className="overflow-hidden rounded-xl border border-silver/15 shadow-[0_40px_100px_-25px_rgba(0,0,0,0.85)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.posterPath}
              alt={`Official poster for ${siteConfig.title}`}
              className="block h-auto w-full"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.4em] text-silver-dim">
        <span>Scroll</span>
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-silver/60 to-transparent" />
      </div>

      <VideoModal
        open={openModal === "trailer"}
        onClose={() => setOpenModal(null)}
        videoId={videos.trailer.id}
        title={videos.trailer.title}
      />
      <VideoModal
        open={openModal === "fullShow"}
        onClose={() => setOpenModal(null)}
        videoId={videos.fullShow.id}
        title={videos.fullShow.title}
        start={parseTimestamp(videos.fullShow.showStart)}
        chapters={scenes}
      />
    </section>
  );
}
