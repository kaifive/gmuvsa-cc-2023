"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { parseTimestamp, type Clip } from "@/lib/show-config";

/* ─── Minimal YouTube IFrame Player API typing ───────────────────── */

type YTPlayer = {
  getCurrentTime: () => number;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  destroy: () => void;
};

type YTConstructor = new (
  element: HTMLIFrameElement | string,
  options: { events?: { onReady?: () => void } },
) => YTPlayer;

declare global {
  interface Window {
    YT?: { Player: YTConstructor };
    onYouTubeIframeAPIReady?: () => void;
  }
}

/**
 * Loads the YouTube IFrame Player API script once per page. Resolves with
 * the global YT namespace.
 */
let ytApiPromise: Promise<NonNullable<Window["YT"]>> | null = null;
function loadYouTubeApi(): Promise<NonNullable<Window["YT"]>> {
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    if (!document.querySelector('script[data-yt-iframe-api]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.setAttribute("data-yt-iframe-api", "true");
      document.body.appendChild(tag);
    }
  });
  return ytApiPromise;
}

/* ─── Component ──────────────────────────────────────────────────── */

type Props = {
  open: boolean;
  onClose: () => void;
  videoId: string | null;
  title: string;
  /** Optional YouTube embed start (seconds) */
  start?: number;
  /** Optional YouTube embed end (seconds) */
  end?: number;
  /**
   * Optional chapter markers — when provided, the modal header updates live
   * as playback advances past each chapter's `start` timestamp.
   */
  chapters?: ReadonlyArray<Clip>;
  /**
   * When true (with `start` + `end` provided), the player seeks back to `start`
   * whenever playback crosses `end` — looping the segment indefinitely. The
   * YouTube `end` URL param is suppressed so the player doesn't pause.
   */
  loop?: boolean;
};

export function VideoModal({
  open,
  onClose,
  videoId,
  title,
  start,
  end,
  chapters,
  loop = false,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [currentTime, setCurrentTime] = useState<number>(start ?? 0);

  // Loop config in a ref so the polling effect can read fresh values without
  // re-attaching the YT player every time props change.
  const loopRef = useRef({ loop, start: start ?? 0, end: end ?? 0 });
  useEffect(() => {
    loopRef.current = { loop, start: start ?? 0, end: end ?? 0 };
  });

  // Re-anchor currentTime when modal opens with a new clip (adjusted during
  // render rather than in an effect)
  const anchor = open ? (start ?? 0) : null;
  const [prevAnchor, setPrevAnchor] = useState(anchor);
  if (anchor !== prevAnchor) {
    setPrevAnchor(anchor);
    if (anchor !== null) setCurrentTime(anchor);
  }

  // ESC + body scroll lock + autofocus
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Build the embed URL
  const src = useMemo(() => {
    if (!videoId) return null;
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      enablejsapi: "1",
    });
    if (start && start > 0) params.set("start", String(start));
    // Omit YouTube's `end` param when looping so the player keeps playing
    // past the end (we'll seek it back manually via the IFrame API).
    if (end && end > 0 && !loop) params.set("end", String(end));
    if (typeof window !== "undefined") {
      params.set("origin", window.location.origin);
    }
    return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
  }, [videoId, start, end, loop]);

  // Pre-sort chapter markers by seconds (only when we actually need them)
  const sortedChapters = useMemo(() => {
    if (!chapters || chapters.length === 0) return null;
    return chapters
      .map((c) => ({ ...c, seconds: parseTimestamp(c.start) }))
      .sort((a, b) => a.seconds - b.seconds);
  }, [chapters]);

  // Attach YT IFrame Player and poll getCurrentTime — needed for either
  // live chapter title updates or segment looping.
  const needsApi = !!sortedChapters || loop;
  useEffect(() => {
    if (!open || !src || !needsApi) return;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    let player: YTPlayer | null = null;
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !iframeRef.current) return;
      player = new YT.Player(iframeRef.current, {
        events: {
          onReady: () => {
            intervalId = setInterval(() => {
              try {
                const t = player?.getCurrentTime();
                if (typeof t !== "number") return;
                setCurrentTime(t);

                const { loop: shouldLoop, start: loopStart, end: loopEnd } =
                  loopRef.current;
                if (shouldLoop && loopEnd > 0 && t >= loopEnd) {
                  player?.seekTo(loopStart, true);
                }
              } catch {
                /* swallow — iframe may have torn down */
              }
            }, 250);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
      try {
        player?.destroy();
      } catch {
        /* ignore */
      }
    };
  }, [open, src, needsApi]);

  // Resolve the displayed title from currentTime if chapters are provided
  const displayTitle = useMemo(() => {
    if (!sortedChapters || sortedChapters.length === 0) return title;
    let current: (typeof sortedChapters)[number] | undefined;
    for (let i = sortedChapters.length - 1; i >= 0; i--) {
      if (sortedChapters[i].seconds <= currentTime) {
        current = sortedChapters[i];
        break;
      }
    }
    if (!current) return title;
    return current.chapter
      ? `${current.chapter} — ${current.title}`
      : current.title;
  }, [sortedChapters, currentTime, title]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="truncate font-editorial text-lg text-bone transition-opacity duration-200">
            {displayTitle}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex-shrink-0 cursor-pointer rounded-full border border-silver/20 bg-void-2 p-2 text-silver transition hover:border-mist hover:text-bone"
            aria-label="Close video"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {src ? (
          <div
            className="overflow-hidden rounded-lg border border-silver/15 bg-void shadow-2xl"
            style={{ aspectRatio: "16/9" }}
          >
            <iframe
              ref={iframeRef}
              key={src}
              className="h-full w-full"
              src={src}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div
            className="flex items-center justify-center rounded-lg border border-dashed border-silver/20 bg-void-2 text-center text-silver"
            style={{ aspectRatio: "16/9" }}
          >
            <div className="px-8">
              <p className="font-editorial text-xl text-bone">{title}</p>
              <p className="mt-2 text-sm">
                Video coming soon — add the YouTube ID to
                <code className="mx-1 rounded bg-void px-1.5 py-0.5 text-xs text-mist">
                  src/lib/show-config.ts
                </code>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
