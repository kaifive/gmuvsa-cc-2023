import { Section } from "@/components/Section";
import { sponsors, type Sponsor } from "@/lib/show-config";

function Tier({
  label,
  items,
  size,
}: {
  label: string;
  items: ReadonlyArray<Sponsor>;
  size: "lg" | "md";
}) {
  if (items.length === 0) return null;

  const sizeClass = {
    lg: "text-xl sm:text-2xl",
    md: "text-lg sm:text-xl",
  }[size];

  return (
    <div className="text-center">
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.32em] text-silver-dim">
        {label}
      </p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {items.map((s, i) => {
          const content = (
            <span className={`font-display font-semibold text-bone ${sizeClass}`}>
              {s.name}
            </span>
          );
          return (
            <li key={`${s.name}-${i}`}>
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-mist"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PlatinumTier({ items }: { items: ReadonlyArray<Sponsor> }) {
  if (items.length === 0) return null;

  return (
    <div className="text-center">
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.32em] text-silver-dim">
        Platinum
      </p>
      <ul className="flex flex-col items-center gap-4">
        {items.map((s, i) => (
          <li key={`${s.name}-${i}`} className="flex flex-col items-center gap-4">
            <span className="block max-w-md text-balance font-display text-2xl font-semibold leading-tight text-bone sm:text-3xl">
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-mist"
                >
                  {s.name}
                </a>
              ) : (
                s.name
              )}
            </span>
            {i < items.length - 1 && (
              <span aria-hidden className="text-base text-silver-dim">
                —
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Sponsors() {
  return (
    <Section id="sponsors" eyebrow="With Thanks To" heading="Our Sponsors">
      <div className="space-y-14">
        <PlatinumTier items={sponsors.platinum} />
        <Tier label="Gold" items={sponsors.gold} size="lg" />
        <Tier label="Silver" items={sponsors.silver} size="md" />
      </div>
    </Section>
  );
}
