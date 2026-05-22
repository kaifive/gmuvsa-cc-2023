import { Section } from "@/components/Section";
import { schedule, scheduleNote } from "@/lib/show-config";

export function Schedule() {
  return (
    <Section
      id="schedule"
      eyebrow="Day Of"
      heading="Culture Show Schedule"
      className="bg-void-2"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-12 text-center text-sm italic text-silver-dim">
          {scheduleNote}
        </p>

        <ol className="relative">
          {schedule.map((item, i) => (
            <li
              key={item.time}
              className="grid grid-cols-[88px_1fr] gap-x-6 border-t border-silver/10 py-6 sm:grid-cols-[140px_1fr] sm:gap-x-10"
            >
              <div className="font-display text-base font-semibold tracking-wide text-chrome sm:text-lg">
                {item.time}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-bone sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-parchment/80 sm:text-base">
                  {item.description}
                </p>
              </div>
              {i === schedule.length - 1 && (
                <div className="col-span-2 mt-6 border-b border-silver/10" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
