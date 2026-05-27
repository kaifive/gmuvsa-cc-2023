"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  videoId: string | null;
  title: string;
  /** Optional YouTube embed start (in seconds) */
  start?: number;
  /** Optional YouTube embed end (in seconds) */
  end?: number;
};

/**
 * Modal that autoplays a YouTube video. Closes on ESC, backdrop click, or X.
 * If videoId is null, renders a small "coming soon" panel so callers can still
 * surface the button without crashing. Pass `start` / `end` to deep-link into
 * a specific moment of the video.
 */
export function VideoModal({ open, onClose, videoId, title, start, end }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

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

  if (!open) return null;

  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (start && start > 0) params.set("start", String(start));
  if (end && end > 0) params.set("end", String(end));
  const src = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg text-bone">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-silver/20 bg-void-2 p-2 text-silver transition hover:border-mist hover:text-bone"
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
              <p className="font-display text-xl text-bone">{title}</p>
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
    </div>
  );
}
