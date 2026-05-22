import { ChevronDown } from "lucide-react";
import { Section } from "@/components/Section";
import { faqs } from "@/lib/show-config";

export function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="Good to Know"
      heading="Frequently Asked Questions"
      className="bg-void-2"
    >
      <div className="mx-auto max-w-3xl">
        <ul className="divide-y divide-silver/10 border-y border-silver/10">
          {faqs.map((faq) => (
            <li key={faq.question}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 transition hover:text-bone">
                  <span className="font-display text-lg font-semibold text-bone sm:text-xl">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="h-5 w-5 flex-shrink-0 text-silver transition duration-300 group-open:rotate-180 group-open:text-mist"
                    aria-hidden
                  />
                </summary>
                <div className="space-y-4 pb-6 pr-10">
                  {faq.answer.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-base leading-relaxed text-parchment/85 sm:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
