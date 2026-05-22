import { Section } from "@/components/Section";
import { sponsors } from "@/lib/show-config";

type Sponsor = { name: string; url: string | null; logo: string | null };

function Tier({
  label,
  items,
  size,
}: {
  label: string;
  items: ReadonlyArray<Sponsor>;
  size: "xl" | "lg" | "md" | "sm";
}) {
  if (items.length === 0) return null;

  const sizeClass = {
    xl: "text-3xl sm:text-4xl",
    lg: "text-2xl sm:text-3xl",
    md: "text-xl sm:text-2xl",
    sm: "text-lg sm:text-xl",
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

export function Sponsors() {
  return (
    <Section id="sponsors" eyebrow="With Thanks To" heading="Our Sponsors">
      <div className="space-y-14">
        <Tier label="Presenting" items={sponsors.presenting} size="xl" />
        <Tier label="Gold" items={sponsors.gold} size="lg" />
        <Tier label="Silver" items={sponsors.silver} size="md" />
        <Tier label="Community" items={sponsors.community} size="sm" />
      </div>
    </Section>
  );
}
