"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock } from "lucide-react";
import { parseTimestamp, type Clip } from "@/lib/show-config";
import { VideoModal } from "@/components/VideoModal";

type Props = {
  clips: Clip[];
  /** YouTube ID of the source video each clip seeks into */
  videoId: string | null;
  /** Fallback title shown in the modal header if a clip has no chapter */
  fallbackTitle: string;
  /**
   * When true, each clip plays its [start, end] segment on a loop and the
   * modal title stays fixed on that clip (chapters disabled). When false
   * (default), playback continues past the start and the modal title updates
   * live as playback crosses other clips' timestamps.
   */
  loop?: boolean;
};

/**
 * Shared gallery — cards open the source video at the clip's timestamp via
 * YouTube's `?start=N` URL param.
 */
export function VideoGallery({ clips, videoId, fallbackTitle, loop = false }: Props) {
  const [active, setActive] = useState<Clip | null>(null);

  const thumbnail = videoId
    ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
    : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {clips.map((clip, i) => (
          <motion.button
            key={`${clip.title}-${clip.start}`}
            type="button"
            onClick={() => setActive(clip)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.55,
              delay: Math.min(i * 0.04, 0.32),
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="group relative flex aspect-video w-full cursor-pointer flex-col justify-end overflow-hidden rounded-lg border border-silver/15 bg-void-2 p-5 text-left transition duration-500 hover:border-mist/50 hover:shadow-[0_25px_60px_-15px_rgba(91,160,217,0.35)]"
            aria-label={`Play ${clip.title} from ${clip.start}`}
          >
            {thumbnail && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={thumbnail}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-45"
              />
            )}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/85 to-void/40"
            />

            {/* Play icon — top right */}
            <span className="pointer-events-none absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-silver/40 bg-void/60 text-bone backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:border-mist group-hover:bg-mist group-hover:text-void">
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" />
            </span>

            {/* Timestamp badge */}
            <span className="relative z-10 mb-3 inline-flex items-center gap-1.5 self-start rounded-full border border-silver/20 bg-void/60 px-2.5 py-1 font-editorial text-xs italic text-silver backdrop-blur-sm">
              <Clock className="h-3 w-3" strokeWidth={1.75} />
              {clip.start}
            </span>

            {clip.chapter && (
              <p className="relative z-10 mb-1 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-silver-dim">
                {clip.chapter}
              </p>
            )}

            <h3 className="relative z-10 text-xl font-semibold leading-tight text-chrome">
              {clip.title}
            </h3>

            {clip.performer && (
              <p className="relative z-10 mt-1.5 font-editorial text-sm italic text-silver">
                {clip.performer}
              </p>
            )}
          </motion.button>
        ))}
      </div>

      <VideoModal
        open={active !== null}
        onClose={() => setActive(null)}
        videoId={videoId}
        title={active ? active.title : fallbackTitle}
        start={active ? parseTimestamp(active.start) : undefined}
        end={active?.end ? parseTimestamp(active.end) : undefined}
        chapters={loop ? undefined : clips}
        loop={loop}
      />
    </>
  );
}
