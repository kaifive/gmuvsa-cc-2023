"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Section } from "@/components/Section";
import {
  scenes,
  videos,
  parseTimestamp,
  type Clip,
} from "@/lib/show-config";
import { VideoModal } from "@/components/VideoModal";

type ActGroup = {
  label: string;
  items: Clip[];
};

/**
 * Group scenes into a playbill structure: non-chaptered items before the
 * first chaptered item become "Prelude"; non-chaptered items after the last
 * chaptered item become "Curtain"; everything else gets bucketed by Act.
 * Act II is split into II.a and II.b at the intermission.
 */
function groupScenes(arr: Clip[]): ActGroup[] {
  const groups: ActGroup[] = [];
  let current: ActGroup | null = null;

  const labelFor = (chapter: string | undefined, hasChapterAfter: boolean) => {
    if (!chapter) return hasChapterAfter ? "Prelude" : "Curtain";
    // Check most-specific prefixes first so "Act III" doesn't get bucketed
    // into "Act II" via startsWith collisions.
    if (chapter.startsWith("Act III")) return "Act III";
    if (chapter.startsWith("Act II.a")) return "Act II.a";
    if (chapter.startsWith("Act II.b")) return "Act II.b";
    if (chapter.startsWith("Act II")) return "Act II";
    if (chapter.startsWith("Act I")) return "Act I";
    return "Other";
  };

  arr.forEach((s, idx) => {
    const hasChapterAfter = arr.slice(idx + 1).some((x) => !!x.chapter);
    const label = labelFor(s.chapter, hasChapterAfter);

    if (!current || current.label !== label) {
      current = { label, items: [] };
      groups.push(current);
    }
    current.items.push(s);
  });

  return groups;
}

/** Pull the Roman-numeral marker out of "Act II.a · Scene V" → "V". */
function sceneMarker(chapter: string | undefined): string | null {
  if (!chapter) return null;
  const m = chapter.match(/Scene\s+([IVX]+)/);
  return m ? m[1] : null;
}

export function Scenes() {
  const [active, setActive] = useState<Clip | null>(null);
  const groups = useMemo(() => groupScenes(scenes), []);

  return (
    <Section
      id="scenes"
      number="IV"
      eyebrow="The Archive"
      heading="Scenes"
      className="bg-void-2"
    >
      {/* Lead — frames the playbill as watchable */}
      <p className="mx-auto mb-14 max-w-2xl text-center font-editorial text-base italic text-silver-dim sm:text-lg">
        The full program — click any scene to play the recording from that
        moment.
      </p>

      <div className="mx-auto max-w-3xl">
        {groups.map((group, gi) => (
          <motion.section
            key={`${group.label}-${gi}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: gi * 0.05,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="mb-16 last:mb-0"
          >
            {/* Act banner */}
            <div className="mb-8 flex items-center gap-5">
              <span className="hairline flex-1" />
              <h3 className="text-chrome text-xs font-semibold uppercase leading-none tracking-[0.55em] sm:text-sm sm:tracking-[0.6em]">
                {group.label}
              </h3>
              <span className="hairline flex-1" />
            </div>

            {/* Scene rows */}
            <ul>
              {group.items.map((scene, si) => {
                const marker = sceneMarker(scene.chapter);
                return (
                  <li key={`${scene.start}-${si}`}>
                    <button
                      type="button"
                      onClick={() => setActive(scene)}
                      className="group grid w-full cursor-pointer grid-cols-[1.75rem_1fr_auto] items-baseline gap-x-4 rounded-sm border-t border-silver/10 px-2 py-5 text-left transition-all duration-300 hover:border-mist/40 hover:bg-mist/[0.04] sm:grid-cols-[3rem_1fr_auto] sm:gap-x-7 sm:px-3"
                    >
                      {/* Scene marker (Roman numeral or ✦) */}
                      <span className="font-editorial text-base italic leading-none text-silver-dim transition-colors duration-300 group-hover:text-mist sm:text-lg">
                        {marker ?? "✦"}
                      </span>

                      {/* Title + optional performer */}
                      <div className="min-w-0">
                        <h4 className="text-chrome text-lg leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                          {scene.title}
                        </h4>
                        {scene.performer && (
                          <p className="mt-1 font-editorial text-sm italic text-silver/85">
                            {scene.performer}
                          </p>
                        )}
                      </div>

                      {/* Play icon + time — play visible at rest so the
                          row reads as a video cue. items-center keeps icon
                          and italic timestamp visually aligned (baseline
                          alignment was offset by SVG box vs italic baseline). */}
                      <span className="inline-flex items-center gap-2 font-editorial text-sm tabular-nums italic transition-colors duration-300 sm:gap-2.5 sm:text-base">
                        <Play
                          className="h-3 w-3 text-silver/40 transition-all duration-300 group-hover:scale-110 group-hover:text-mist sm:h-[0.85rem] sm:w-[0.85rem]"
                          fill="currentColor"
                        />
                        <span className="text-silver-dim leading-none transition-colors duration-300 group-hover:text-bone">
                          {scene.start}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.section>
        ))}
      </div>

      <VideoModal
        open={active !== null}
        onClose={() => setActive(null)}
        videoId={videos.fullShow.id}
        title={active?.title ?? videos.fullShow.title}
        start={active ? parseTimestamp(active.start) : undefined}
        chapters={scenes}
      />
    </Section>
  );
}
