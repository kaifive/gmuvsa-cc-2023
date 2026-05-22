import { Section } from "@/components/Section";
import { schedule, scheduleNote } from "@/lib/show-config";

export function Schedule() {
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

          {schedule.map((item, i) => (
            <li
              key={item.time}
              className="relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-5 py-7 sm:grid-cols-[9rem_1fr] sm:gap-x-10"
            >
              {/* Time marker */}
              <div className="relative flex items-center justify-end gap-3">
                <span className="hidden font-display text-base font-semibold tracking-wide text-chrome sm:inline sm:text-lg">
                  {item.time}
                </span>
                <span
                  aria-hidden
                  className="relative z-10 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-silver/80 ring-4 ring-void"
                />
              </div>

              <div>
                {/* Time on mobile, above title */}
                <p className="mb-1 font-display text-sm font-semibold tracking-wide text-chrome sm:hidden">
                  {item.time}
                </p>
                <h3 className="font-display text-lg font-semibold leading-tight text-bone sm:text-xl">
                  <span className="mr-3 font-editorial text-base font-normal italic text-silver-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment/75 sm:text-base">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
