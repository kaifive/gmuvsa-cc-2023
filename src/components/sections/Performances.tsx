"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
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
type Style = "modern" | "traditional";
type CategoryFilter = Category | "all";
type StyleFilter = Style | "all";

/**
 * Derive a category from the performance — prefers the explicit `category`
 * field; falls back to a regex match on the title.
 */
function categorize(perf: Performance): Category {
  if (perf.category) return perf.category;
  if (/martial|fight/i.test(perf.title)) return "martial";
  if (/fashion/i.test(perf.title)) return "fashion";
  if (/lion dance/i.test(perf.title)) return "variety";
  if (/dance/i.test(perf.title)) return "dance";
  return "variety";
}

const CATEGORY: Record<
  Category,
  { label: string; stripeBg: string; text: string; glowRGB: string }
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

const CATEGORY_FILTERS: CategoryFilter[] = ["all", "dance", "martial", "fashion", "variety"];
const STYLE_FILTERS: StyleFilter[] = ["all", "modern", "traditional"];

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
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [styleFilter, setStyleFilter] = useState<StyleFilter>("all");

  const annotated = useMemo(
    () =>
      performances.map((p, originalIndex) => ({
        clip: p,
        originalIndex,
        category: categorize(p),
      })),
    [],
  );

  const categoryCounts = useMemo(() => {
    const c: Record<CategoryFilter, number> = {
      all: annotated.length,
      martial: 0,
      dance: 0,
      fashion: 0,
      variety: 0,
    };
    annotated.forEach((a) => (c[a.category] += 1));
    return c;
  }, [annotated]);

  const styleCounts = useMemo(() => {
    const c: Record<StyleFilter, number> = {
      all: annotated.length,
      modern: 0,
      traditional: 0,
    };
    annotated.forEach((a) => {
      if (a.clip.style) c[a.clip.style] += 1;
    });
    return c;
  }, [annotated]);

  const visible = useMemo(
    () =>
      annotated.filter(
        (a) =>
          (categoryFilter === "all" || a.category === categoryFilter) &&
          (styleFilter === "all" || a.clip.style === styleFilter),
      ),
    [annotated, categoryFilter, styleFilter],
  );

  /** Clicking an already-active pill resets to "all". Clicking "all" while
   *  already active is a no-op. */
  const onCategoryClick = (next: CategoryFilter) => {
    setCategoryFilter((current) =>
      next !== "all" && next === current ? "all" : next,
    );
  };
  const onStyleClick = (next: StyleFilter) => {
    setStyleFilter((current) =>
      next !== "all" && next === current ? "all" : next,
    );
  };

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
      {/* Two-row filter — style then discipline */}
      <div className="mb-12 flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {STYLE_FILTERS.map((f) => (
            <FilterPill
              key={f}
              active={styleFilter === f}
              onClick={() => onStyleClick(f)}
              count={styleCounts[f]}
            >
              {f === "all" ? "All" : f === "modern" ? "Modern" : "Traditional"}
            </FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORY_FILTERS.map((f) => {
            const meta = f === "all" ? null : CATEGORY[f];
            return (
              <FilterPill
                key={f}
                active={categoryFilter === f}
                onClick={() => onCategoryClick(f)}
                count={categoryCounts[f]}
                dotClass={meta?.stripeBg}
              >
                {f === "all" ? "All" : meta!.label}
              </FilterPill>
            );
          })}
        </div>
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
                className="group relative flex min-h-[26rem] w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-silver/15 bg-gradient-to-br from-void-2 to-void-3 text-left transition-all duration-500 hover:-translate-y-1 hover:border-silver/30 hover:shadow-[0_30px_70px_-20px_var(--cat-glow)]"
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

                {/* Category-tinted glow on hover */}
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
                  className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-silver/40 bg-void/70 text-bone opacity-0 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                >
                  <Play
                    className="h-4 w-4 translate-x-px"
                    fill="currentColor"
                  />
                </span>

                <div className="relative z-10 flex h-full flex-col p-6">
                  {/* Top row — category badge (left) + style badge (right) */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "flex items-center gap-1.5 text-[0.65rem] font-medium uppercase tracking-[0.22em]",
                        meta.text,
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-1 w-1 rounded-full",
                          meta.stripeBg,
                        )}
                      />
                      {meta.label}
                    </span>
                    {perf.style && (
                      <span className="flex-shrink-0 rounded-full border border-silver/15 bg-void/50 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-silver backdrop-blur-sm">
                        {perf.style === "traditional"
                          ? "Traditional"
                          : "Modern"}
                      </span>
                    )}
                  </div>

                  {/* Big display numeral */}
                  <div className="my-4 flex flex-1 items-center">
                    <span className="text-chrome font-display font-bold leading-none -tracking-[0.04em] text-[clamp(4rem,9vw,6rem)]">
                      {String(originalIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom: title, performer (italic), credits, time */}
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
                            <span className="text-silver-dim">
                              Presented by{" "}
                            </span>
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

function FilterPill({
  active,
  onClick,
  count,
  dotClass,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  dotClass?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-all duration-300",
        active
          ? "border-bone bg-bone text-void shadow-[0_0_30px_-8px_rgba(244,240,232,0.5)]"
          : "border-silver/20 text-silver hover:border-silver/50 hover:text-bone",
      )}
    >
      {dotClass && (
        <span
          className={cn(
            "inline-block h-1.5 w-1.5 rounded-full",
            dotClass,
          )}
        />
      )}
      <span>{children}</span>
      <span className="text-[0.65em] tracking-normal opacity-50">{count}</span>
    </button>
  );
}
