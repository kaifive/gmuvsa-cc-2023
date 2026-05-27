import { Section } from "@/components/Section";
import { acknowledgments } from "@/lib/show-config";

export function Acknowledgments() {
  return (
    <Section
      id="acknowledgments"
      number="VIII"
      eyebrow="In Gratitude"
      heading="Special Thanks"
      className="bg-void-2"
    >
      <ul className="mx-auto max-w-2xl space-y-5 text-center">
        {acknowledgments.map((line, i) => (
          <li
            key={i}
            className="font-editorial text-[clamp(1.05rem,1.4vw,1.35rem)] italic leading-relaxed text-parchment/90"
          >
            {line}
          </li>
        ))}
      </ul>

      <div className="mt-16 flex justify-center">
        <span aria-hidden className="font-editorial text-2xl italic text-silver-dim">
          ❦
        </span>
      </div>
    </Section>
  );
}
