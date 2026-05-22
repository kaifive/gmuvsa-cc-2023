"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { synopsis } from "@/lib/show-config";

export function Synopsis() {
  return (
    <Section id="synopsis" number="I" eyebrow="The Story" heading="Synopsis">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
        className="mx-auto max-w-3xl"
      >
        <p className="drop-cap text-[clamp(1.05rem,1.3vw,1.25rem)] leading-[1.85] text-parchment/90">
          {synopsis.body}
        </p>
      </motion.div>
    </Section>
  );
}
