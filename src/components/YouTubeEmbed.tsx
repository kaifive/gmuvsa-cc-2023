"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Props = {
  id: string;
  title: string;
  /** aspect ratio width/height — default 16/9 */
  aspect?: string;
};

/**
 * Lite YouTube embed: shows the YT poster image until clicked, then swaps in
 * the real iframe. Keeps the page fast even with many embeds on the Watch
 * section.
 */
export function YouTubeEmbed({ id, title, aspect = "16/9" }: Props) {
  const [active, setActive] = useState(false);
  const poster = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg border border-silver/10 bg-void-2 shadow-2xl"
      style={{ aspectRatio: aspect }}
    >
      {active ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex h-full w-full items-center justify-center transition"
          aria-label={`Play ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/20 to-transparent" />
          <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-mist/90 text-void shadow-2xl ring-1 ring-bone/40 transition group-hover:scale-110 group-hover:bg-mist">
            <Play className="h-8 w-8 translate-x-0.5" fill="currentColor" />
          </span>
          <span className="absolute bottom-4 left-4 right-4 z-10 text-left text-sm font-medium text-bone drop-shadow-lg">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}

export function VideoPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex w-full items-center justify-center rounded-lg border border-dashed border-silver/20 bg-void-2 text-sm text-silver-dim"
      style={{ aspectRatio: "16/9" }}
    >
      <div className="text-center">
        <Play className="mx-auto mb-2 h-6 w-6 opacity-50" />
        <p>{label}</p>
        <p className="mt-1 text-xs">Drop the YouTube ID into show-config.ts</p>
      </div>
    </div>
  );
}
