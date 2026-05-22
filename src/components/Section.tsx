"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  /** Roman-numeral act marker, e.g. "I", "II", "III" */
  number?: string;
  eyebrow?: string;
  heading?: string;
  className?: string;
  containerClassName?: string;
  align?: "center" | "left";
  children: React.ReactNode;
};

export function Section({
  id,
  number,
  eyebrow,
  heading,
  className,
  containerClassName,
  align = "center",
  children,
}: Props) {
  const hasHeader = Boolean(number || eyebrow || heading);

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 px-6 py-24 sm:py-32 md:py-40",
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-6xl", containerClassName)}>
        {hasHeader && (
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
            className={cn(
              "mb-16 md:mb-20",
              align === "center" ? "text-center" : "text-left",
            )}
          >
            {/* Top eyebrow row: Roman numeral · eyebrow text */}
            {(number || eyebrow) && (
              <div
                className={cn(
                  "mb-5 flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.36em] text-silver-dim sm:text-xs",
                  align === "center" ? "justify-center" : "justify-start",
                )}
              >
                {number && (
                  <span className="font-editorial text-base italic tracking-normal text-silver sm:text-lg">
                    {number}.
                  </span>
                )}
                {number && eyebrow && (
                  <span aria-hidden className="h-px w-8 bg-silver/30" />
                )}
                {eyebrow && <span>{eyebrow}</span>}
              </div>
            )}

            {/* Heading */}
            {heading && (
              <h2 className="text-chrome font-display font-semibold leading-[0.95] text-[clamp(2.25rem,5.4vw,4.25rem)]">
                {heading}
              </h2>
            )}

            {/* Ornamental flourish under heading */}
            {heading && (
              <div
                className={cn(
                  "mt-7 flex items-center gap-3 text-silver/60",
                  align === "center" ? "justify-center" : "justify-start",
                )}
                aria-hidden
              >
                <span className="hairline w-16 sm:w-24" />
                <span className="text-sm">✦</span>
                <span className="hairline w-16 sm:w-24" />
              </div>
            )}
          </motion.header>
        )}

        {children}
      </div>
    </section>
  );
}
