"use client";

import { useScroll, useTransform, motion } from "framer-motion";

/**
 * Fixed full-viewport smoke layer that drifts with page scroll. Two layers at
 * different speeds give a parallax sense of depth. The smoke itself is an SVG
 * fractal-noise filter — rasterized once by the browser then transformed via
 * CSS, so the scroll handler stays cheap.
 */
export function SmokeBackground() {
  const { scrollYProgress } = useScroll();
  const yFar = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const yNear = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityNear = useTransform(scrollYProgress, [0, 0.4, 1], [0.18, 0.28, 0.22]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base flat void so the smoke has something to sit on */}
      <div className="absolute inset-0 bg-void" />

      {/* Far layer — slow, dim, broader wisps */}
      <motion.div
        style={{ y: yFar }}
        className="absolute -inset-y-[20%] inset-x-0 opacity-15"
      >
        <SmokeSVG seed={3} baseFrequency="0.005 0.009" blur={32} />
      </motion.div>

      {/* Near layer — faster, slightly brighter, finer wisps */}
      <motion.div
        style={{ y: yNear, opacity: opacityNear }}
        className="absolute -inset-y-[25%] inset-x-0"
      >
        <SmokeSVG seed={7} baseFrequency="0.009 0.014" blur={22} />
      </motion.div>

      {/* Soft vignette to keep edges from feeling cluttered */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_30%,rgba(5,6,10,0.85)_100%)]" />
    </div>
  );
}

function SmokeSVG({
  seed,
  baseFrequency,
  blur,
}: {
  seed: number;
  baseFrequency: string;
  blur: number;
}) {
  const id = `smoke-${seed}`;
  return (
    <svg
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id={id} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves="3"
            seed={seed}
          />
          <feGaussianBlur stdDeviation={blur} />
          {/* Tint toward cool silver-white, cap alpha so it stays wispy */}
          <feColorMatrix
            values="
              0 0 0 0 0.92
              0 0 0 0 0.96
              0 0 0 0 1
              0 0 0 0.55 0
            "
          />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
