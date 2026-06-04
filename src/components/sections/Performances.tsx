"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Repeat } from "lucide-react";
import { Section } from "@/components/Section";
import {
  performances,
  videos,
  parseTimestamp,
  type Performance,
} from "@/lib/show-config";
import { VideoModal } from "@/components/VideoModal";
import { cn } from "@/lib/cn";

type Category = "martial" | "dance" | "fashion" | "variety";
type Filter = Category | "all";

/** Derive a performance category from its title. */
function categorize(title: string): Category {
  if (/martial|fight/i.test(title)) return "martial";
  if (/fashion/i.test(title)) return "fashion";
  if (/lion dance/i.test(title)) return "variety";
  if (/dance/i.test(title)) return "dance";
  return "variety";
}

const CATEGORY: Record<
  Category,
  {
    label: string;
    stripeBg: string;
    text: string;
    glowRGB: string;
  }
> = {
  martial: {
    label: "Martial Arts",
    stripeBg: "bg-ember",
    text: "text-ember",
    glowRGB: "200,144,96",
  },
  dance: {
    label: "Dance",
    stripeBg: "bg-jade",
    text: "text-jade",
    glowRGB: "76,176,136",
  },
  fashion: {
    label: "Fashion",
    stripeBg: "bg-mist",
    text: "text-mist",
    glowRGB: "91,160,217",
  },
  variety: {
    label: "Variety",
    stripeBg: "bg-silver",
    text: "text-silver",
    glowRGB: "212,207,196",
  },
};

const FILTER_ORDER: Filter[] = ["all", "dance", "martial", "fashion", "variety"];

/**
 * Compact credit line for one role — "Dir. Jack Vuong, Darwin Rodriguez, Jaqueline Vo".
 * Returns null when there's nothing to render so the parent can skip the row.
 */
function Credit({
  role,
  names,
}: {
  role: string;
  names: string[] | undefined;
}) {
  if (!names || names.length === 0) return null;
  return (
    <p className="text-[0.78rem] leading-snug text-silver">
      <span className="text-silver-dim">{role} </span>
      {names.join(", ")}
    </p>
  );
}

export function Performances() {
  const [active, setActive] = useState<Performance | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const annotated = useMemo(
    () =>
      performances.map((p, originalIndex) => ({
        clip: p,
        originalIndex,
        category: categorize(p.title),
      })),
    [],
  );

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: annotated.length,
      martial: 0,
      dance: 0,
      fashion: 0,
      variety: 0,
    };
    annotated.forEach((a) => (c[a.category] += 1));
    return c;
  }, [annotated]);

  const visible = useMemo(
    () =>
      filter === "all"
        ? annotated
        : annotated.filter((a) => a.category === filter),
    [annotated, filter],
  );

  if (performances.length === 0) {
    return (
      <Section
        id="performances"
        number="V"
        eyebrow="Highlights"
        heading="Performances"
      >
        <div className="mx-auto max-w-xl rounded-lg border border-dashed border-silver/20 bg-void/40 px-8 py-12 text-center">
          <p className="font-editorial text-xl italic text-bone">
            Performance highlights coming soon
          </p>
        </div>
      </Section>
    );
  }

  return (
    <Section
      id="performances"
      number="V"
      eyebrow="Highlights"
      heading="Performances"
    >
      {/* Filter pills */}
      <div className="mb-14 flex flex-wrap items-center justify-center gap-2">
        {FILTER_ORDER.map((f) => {
          const isActive = filter === f;
          const meta = f === "all" ? null : CATEGORY[f];
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "group inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-all duration-300",
                isActive
                  ? "border-bone bg-bone text-void shadow-[0_0_30px_-8px_rgba(244,240,232,0.5)]"
                  : "border-silver/20 text-silver hover:border-silver/50 hover:text-bone",
              )}
            >
              {meta && (
                <span
                  className={cn(
                    "inline-block h-1.5 w-1.5 rounded-full",
                    meta.stripeBg,
                  )}
                />
              )}
              <span>{f === "all" ? "All" : meta!.label}</span>
              <span className="text-[0.65em] tracking-normal opacity-50">
                {counts[f]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((entry, i) => {
            const { clip: perf, originalIndex, category } = entry;
            const meta = CATEGORY[category];
            const hasCredits =
              perf.directors || perf.choreographers || perf.presentedBy;
            return (
              <motion.button
                key={`${perf.title}-${perf.start}`}
                type="button"
                onClick={() => setActive(perf)}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(i * 0.035, 0.28),
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                style={
                  {
                    "--cat-glow": `rgba(${meta.glowRGB}, 0.4)`,
                  } as React.CSSProperties
                }
                className="group relative flex w-full min-h-[26rem] cursor-pointer flex-col overflow-hidden rounded-lg border border-silver/15 bg-gradient-to-br from-void-2 to-void-3 text-left transition-all duration-500 hover:-translate-y-1 hover:border-silver/30 hover:shadow-[0_30px_70px_-20px_var(--cat-glow)]"
                aria-label={`Play ${perf.title} on loop from ${perf.start}`}
              >
                {/* Vertical category stripe */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-0 bottom-0 w-[3px] opacity-70 transition-opacity duration-500 group-hover:opacity-100",
                    meta.stripeBg,
                  )}
                />

                {/* Category-tinted ambient glow on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(70% 70% at 0% 0%, var(--cat-glow), transparent 70%)`,
                  }}
                />

                {/* Play button — hover reveal */}
                <span
                  aria-hidden
                  className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-silver/40 bg-void/70 text-bone backdrop-blur-md opacity-0 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                >
                  <Play
                    className="h-4 w-4 translate-x-px"
                    fill="currentColor"
                  />
                </span>

                {/* Card content */}
                <div className="relative z-10 flex h-full flex-col p-6">
                  {/* Top row — tags + loop badge */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.65rem] font-medium uppercase tracking-[0.22em]",
                      )}
                    >
                      <span className={cn("flex items-center gap-1.5", meta.text)}>
                        <span
                          className={cn(
                            "inline-block h-1 w-1 rounded-full",
                            meta.stripeBg,
                          )}
                        />
                        {meta.label}
                      </span>
                      {perf.style && (
                        <>
                          <span className="text-silver-dim/40">·</span>
                          <span className="text-silver">
                            {perf.style === "traditional"
                              ? "Traditional"
                              : "Modern"}
                          </span>
                        </>
                      )}
                    </span>
                    <span className="flex-shrink-0 inline-flex items-center gap-1 rounded-full border border-silver/15 bg-void/50 px-2 py-0.5 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-silver-dim backdrop-blur-sm">
                      <Repeat className="h-2.5 w-2.5" strokeWidth={2} />
                      Loop
                    </span>
                  </div>

                  {/* Big display numeral — uses original index so the number
                      stays tied to the performance, not its filtered position */}
                  <div className="my-4 flex flex-1 items-center">
                    <span className="text-chrome font-display font-bold leading-none -tracking-[0.04em] text-[clamp(4rem,9vw,6rem)]">
                      {String(originalIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom block — title, performer, credits, time */}
                  <div>
                    <h3 className="text-chrome text-xl font-semibold leading-tight">
                      {perf.title}
                    </h3>
                    {perf.performer && (
                      <p className="mt-1 font-editorial text-sm italic text-silver">
                        {perf.performer}
                      </p>
                    )}

                    {hasCredits && (
                      <div className="mt-3 space-y-1">
                        <Credit role="Dir." names={perf.directors} />
                        <Credit role="Chor." names={perf.choreographers} />
                        {perf.presentedBy && (
                          <p className="text-[0.78rem] leading-snug text-silver">
                            <span className="text-silver-dim">Presented by </span>
                            {perf.presentedBy}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-4 border-t border-silver/10 pt-3">
                      <span className="font-editorial text-sm italic text-silver-dim">
                        {perf.start}
                        <span className="px-1.5 opacity-50">→</span>
                        {perf.end}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <VideoModal
        open={active !== null}
        onClose={() => setActive(null)}
        videoId={videos.fullShow.id}
        title={active?.title ?? videos.fullShow.title}
        start={active ? parseTimestamp(active.start) : undefined}
        end={active?.end ? parseTimestamp(active.end) : undefined}
        loop
      />
    </Section>
  );
}
