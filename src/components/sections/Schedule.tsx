"use client";

import { useState } from "react";
import { Section } from "@/components/Section";
import { VideoModal } from "@/components/VideoModal";
import {
  parseTimestamp,
  schedule,
  scheduleNote,
  scenes,
  videos,
} from "@/lib/show-config";

export function Schedule() {
  const [openFullShow, setOpenFullShow] = useState(false);

  return (
    <Section
      id="schedule"
      number="II"
      eyebrow="Day Of"
      heading="Culture Show Schedule"
      className="bg-void-2"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-16 text-center font-editorial text-base italic text-silver-dim sm:text-lg">
          {scheduleNote}
        </p>

        <ol className="relative">
          {/* Continuous vertical line down the left side, behind the markers */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[1.125rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-silver/25 to-transparent sm:left-[7.75rem]"
          />

          {schedule.map((item) => {
            const canOpenFullShow = item.openFullShow && videos.fullShow.id;
            return (
              <li
                key={item.time}
                className="relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-5 py-7 sm:grid-cols-[9rem_1fr] sm:gap-x-10"
              >
                {/* Time marker */}
                <div className="relative flex items-center justify-end gap-3">
                  <span className="hidden text-base font-semibold tracking-wide text-chrome sm:inline sm:text-lg">
                    {item.time}
                  </span>
                  <span
                    aria-hidden
                    className="relative z-10 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-silver/80 ring-4 ring-void"
                  />
                </div>

                <div>
                  {/* Time on mobile, above title */}
                  <p className="mb-1 text-sm font-semibold tracking-wide text-chrome sm:hidden">
                    {item.time}
                  </p>
                  <h3 className="font-display text-lg font-semibold leading-tight text-bone sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-parchment/75 sm:text-base">
                    {canOpenFullShow ? (
                      <button
                        type="button"
                        onClick={() => setOpenFullShow(true)}
                        className="cursor-pointer border-b border-silver/40 text-bone transition hover:border-mist hover:text-mist"
                      >
                        {item.description}
                      </button>
                    ) : (
                      item.description
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <VideoModal
        open={openFullShow}
        onClose={() => setOpenFullShow(false)}
        videoId={videos.fullShow.id}
        title={videos.fullShow.title}
        start={parseTimestamp(videos.fullShow.showStart)}
        chapters={scenes}
      />
    </Section>
  );
}
