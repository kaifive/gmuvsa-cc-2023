import { Section } from "@/components/Section";
import { acknowledgments } from "@/lib/show-config";
import { Sparkles } from "lucide-react";

export function Acknowledgments() {
  return (
    <Section
      id="acknowledgments"
      eyebrow="In Gratitude"
      heading="Special Thanks"
      className="bg-void-2/85"
    >
      <ul className="mx-auto grid max-w-3xl grid-cols-1 gap-3">
        {acknowledgments.map((line, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-md border border-silver/10 bg-void/40 px-5 py-4 text-parchment/90"
          >
            <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-jade" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
