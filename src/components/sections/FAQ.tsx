"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Section } from "@/components/Section";
import { faqs } from "@/lib/show-config";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section
      id="faq"
      number="IV"
      eyebrow="Good to Know"
      heading="Frequently Asked Questions"
      className="bg-void-2"
    >
      <ul className="mx-auto max-w-3xl divide-y divide-silver/10 border-y border-silver/10">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <li key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full cursor-pointer items-baseline gap-6 py-7 text-left transition"
              >
                <span className="font-editorial text-base italic text-silver-dim sm:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-lg font-semibold leading-snug text-bone transition group-hover:text-chrome sm:text-xl">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
                  className="flex-shrink-0 text-silver"
                  aria-hidden
                >
                  <Plus className="h-5 w-5" strokeWidth={1.5} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
                      opacity: { duration: 0.3, delay: isOpen ? 0.1 : 0 },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 pb-8 pl-10 pr-10 sm:pl-12">
                      {faq.answer.map((paragraph, j) => (
                        <p
                          key={j}
                          className="text-[clamp(0.95rem,1vw,1.05rem)] leading-[1.75] text-parchment/85"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
