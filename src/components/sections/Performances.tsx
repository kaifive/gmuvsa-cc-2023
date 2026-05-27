"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";
import { Section } from "@/components/Section";
import { performances, videos, parseTimestamp, type Performance } from "@/lib/show-config";
import { VideoModal } from "@/components/VideoModal";

export function Performances() {
  const [active, setActive] = useState<Performance | null>(null);

  const fullShowId = videos.fullShow.id;
  const youtubeThumbnail = fullShowId
    ? `https://i.ytimg.com/vi/${fullShowId}/maxresdefault.jpg`
    : null;

  return (
    <Section
      id="performances"
      number="IV"
      eyebrow="The Archive"
      heading="Performances"
    >
      <p className="mx-auto mb-16 max-w-2xl text-center font-editorial text-base italic text-silver-dim sm:text-lg">
        Each card plays the full show recording from that moment. Use the
        full timeline whenever you want.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {performances.map((perf, i) => (
          <motion.button
            key={`${perf.title}-${perf.start}`}
            type="button"
            onClick={() => setActive(perf)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.05,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="group relative flex aspect-video w-full cursor-pointer flex-col justify-end overflow-hidden rounded-lg border border-silver/15 bg-void-2 p-5 text-left transition duration-500 hover:border-mist/50 hover:shadow-[0_25px_60px_-15px_rgba(91,160,217,0.35)]"
            aria-label={`Play ${perf.title} from ${perf.start}`}
          >
            {/* Backdrop — uses the full-show YouTube thumbnail, heavily darkened */}
            {youtubeThumbnail && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={youtubeThumbnail}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-45"
              />
            )}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/85 to-void/40"
            />

            {/* Play icon — appears on hover */}
            <span className="pointer-events-none absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-silver/40 bg-void/60 text-bone backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:border-mist group-hover:bg-mist group-hover:text-void">
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" />
            </span>

            {/* Timestamp badge */}
            <span className="relative z-10 mb-3 inline-flex items-center gap-1.5 self-start rounded-full border border-silver/20 bg-void/60 px-2.5 py-1 font-editorial text-xs italic text-silver backdrop-blur-sm">
              <Clock className="h-3 w-3" strokeWidth={1.75} />
              {perf.start}
            </span>

            <h3 className="relative z-10 text-xl font-semibold leading-tight text-chrome">
              {perf.title}
            </h3>
            {perf.performer && (
              <p className="relative z-10 mt-1.5 font-editorial text-sm italic text-silver">
                {perf.performer}
              </p>
            )}
          </motion.button>
        ))}
      </div>

      <VideoModal
        open={active !== null}
        onClose={() => setActive(null)}
        videoId={fullShowId}
        title={active ? active.title : videos.fullShow.title}
        start={active ? parseTimestamp(active.start) : undefined}
        end={active?.end ? parseTimestamp(active.end) : undefined}
      />
    </Section>
  );
}
