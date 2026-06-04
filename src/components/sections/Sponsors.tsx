import { Section } from "@/components/Section";
import { sponsors, type Sponsor } from "@/lib/show-config";

function TierLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.4em] text-silver-dim">
      <span aria-hidden className="hairline w-12" />
      <span>{children}</span>
      <span aria-hidden className="hairline w-12" />
    </div>
  );
}

function FlatTier({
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
    lg: "text-[clamp(1.25rem,2.4vw,1.75rem)]",
    md: "text-[clamp(1.05rem,1.8vw,1.375rem)]",
  }[size];

  return (
    <div>
      <TierLabel>{label}</TierLabel>
      <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
        {items.map((s, i) => {
          const content = (
            <span className={`font-editorial font-semibold text-bone ${sizeClass}`}>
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
    <div>
      <TierLabel>Platinum</TierLabel>
      <ul className="mt-8 flex flex-col items-center gap-6">
        {items.map((s, i) => (
          <li key={`${s.name}-${i}`} className="flex flex-col items-center gap-6">
            <span className="block max-w-2xl text-balance text-center font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-semibold leading-tight text-bone">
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
              <span aria-hidden className="font-editorial text-xl italic text-silver-dim">
                ✦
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
    <Section id="sponsors" number="VII" eyebrow="With Thanks To" heading="Our Sponsors">
      <div className="space-y-20">
        <PlatinumTier items={sponsors.platinum} />
        <FlatTier label="Gold" items={sponsors.gold} size="lg" />
        <FlatTier label="Silver" items={sponsors.silver} size="md" />
      </div>
    </Section>
  );
}
