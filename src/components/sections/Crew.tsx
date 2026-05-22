import { Section } from "@/components/Section";
import { crew } from "@/lib/show-config";

export function Crew() {
  return (
    <Section
      id="crew"
      eyebrow="Behind the Curtain"
      heading="Production Team"
      className="bg-void-2/85"
    >
      <dl className="mx-auto grid max-w-3xl grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2">
        {crew.map((person, i) => (
          <div
            key={`${person.role}-${i}`}
            className="flex items-baseline justify-between gap-4 border-b border-silver/10 pb-3"
          >
            <dt className="text-xs font-medium uppercase tracking-[0.2em] text-silver-dim">
              {person.role}
            </dt>
            <dd className="text-right font-display text-base text-bone">
              {person.name}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
