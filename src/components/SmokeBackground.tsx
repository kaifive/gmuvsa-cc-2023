"use client";

import { useScroll, useTransform, motion } from "framer-motion";

/**
 * Fixed full-viewport layer of incense-style wisps. Each wisp is a soft
 * vertical gradient column that continuously rises from below the viewport
 * to above it via a CSS keyframe animation. Scroll progress adds a Y boost
 * so the wisps appear to lift faster as the visitor moves through the page —
 * the page itself feels like it's tied together by the rising smoke.
 *
 * Section backgrounds sit on top of this layer at ~85% opacity, so the
 * wisps stay visible through every section as a quiet connecting thread.
 */

// Fixed (non-random) values so SSR + hydration match.
const wisps = [
  { left: 6,  width: 90,  delay: 0,    duration: 26, peak: 0.35 },
  { left: 18, width: 70,  delay: -9,   duration: 22, peak: 0.45 },
  { left: 30, width: 110, delay: -16,  duration: 30, peak: 0.30 },
  { left: 44, width: 80,  delay: -4,   duration: 24, peak: 0.50 },
  { left: 56, width: 95,  delay: -12,  duration: 28, peak: 0.35 },
  { left: 68, width: 75,  delay: -20,  duration: 23, peak: 0.45 },
  { left: 80, width: 100, delay: -7,   duration: 27, peak: 0.32 },
  { left: 92, width: 70,  delay: -15,  duration: 21, peak: 0.42 },
];

export function SmokeBackground() {
  const { scrollYProgress } = useScroll();
  // Boost: as page scrolls top→bottom, all wisps lift an extra 60vh
  const yBoost = useTransform(scrollYProgress, [0, 1], ["0vh", "-60vh"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base void color */}
      <div className="absolute inset-0 bg-void" />

      {/* Scroll-boosted wrapper — pushes every wisp further up as page scrolls */}
      <motion.div style={{ y: yBoost }} className="absolute inset-0">
        {wisps.map((w, i) => (
          <div
            key={i}
            style={{
              left: `${w.left}%`,
              width: `${w.width}px`,
              animation: `rise ${w.duration}s linear infinite`,
              animationDelay: `${w.delay}s`,
              ["--wisp-peak" as string]: w.peak,
            }}
            className="absolute bottom-0 h-[100vh] blur-2xl"
          >
            <div className="h-full w-full bg-[linear-gradient(to_top,rgba(236,230,211,0)_0%,rgba(236,230,211,0.55)_45%,rgba(236,230,211,0)_100%)]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
