"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { synopsis } from "@/lib/show-config";

export function Synopsis() {
  return (
    <Section id="synopsis" eyebrow="The Story" heading="Synopsis">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-3xl"
      >
        <p className="text-lg leading-relaxed text-parchment/90 sm:text-xl">
          {synopsis.body}
        </p>
      </motion.div>
    </Section>
  );
}
