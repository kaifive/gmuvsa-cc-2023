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
 * Group scenes into a playbill structure: any non-chaptered item before the
 * first chaptered item becomes "Prelude"; non-chaptered items after the last
 * chaptered item become "Curtain"; everything else gets bucketed by Act.
 */
function groupScenes(arr: Clip[]): ActGroup[] {
  const groups: ActGroup[] = [];
  let current: ActGroup | null = null;

  arr.forEach((s, idx) => {
    let label: string;
    if (!s.chapter) {
      const hasChapterAfter = arr.slice(idx + 1).some((x) => !!x.chapter);
      label = hasChapterAfter ? "Prelude" : "Curtain";
    } else if (s.chapter.includes("Act III")) {
      label = "Act III";
    } else if (s.chapter.includes("Act II")) {
      label = "Act II";
    } else if (s.chapter.includes("Act I")) {
      label = "Act I";
    } else {
      label = "Other";
    }

    if (!current || current.label !== label) {
      current = { label, items: [] };
      groups.push(current);
    }
    current.items.push(s);
  });

  return groups;
}

/** Pull the Roman-numeral marker out of "Act II · Scene VII" → "VII". */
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
      <div className="mx-auto max-w-3xl">
        {groups.map((group, gi) => (
          <motion.section
            key={`${group.label}-${gi}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: gi * 0.06,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="mb-16 last:mb-0"
          >
            {/* Act banner — ornate divider with the label centered */}
            <div className="mb-9 flex items-center gap-5">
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
                      className="group grid w-full cursor-pointer grid-cols-[1.75rem_1fr_auto] items-baseline gap-x-4 border-t border-silver/10 py-5 text-left transition-colors duration-300 hover:border-mist/30 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-7"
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

                      {/* Time + play hint */}
                      <span className="flex items-baseline gap-2 font-editorial text-sm tabular-nums italic text-silver-dim transition-colors duration-300 group-hover:text-bone sm:gap-3 sm:text-base">
                        {scene.start}
                        <Play
                          className="h-3 w-3 -translate-y-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          fill="currentColor"
                        />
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
