"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { cast } from "@/lib/show-config";

export function Cast() {
  return (
    <Section id="cast" eyebrow="Featuring" heading="The Cast">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-3">
        {cast.map((member, i) => (
          <motion.article
            key={`${member.name}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-lg border border-silver/10 bg-gradient-to-br from-void-2 to-void-3 p-6 transition hover:border-mist/40"
          >
            {/* Decorative gradient orb on hover */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-mist/0 blur-2xl transition group-hover:bg-mist/20" />

            <p className="text-xs font-medium uppercase tracking-[0.24em] text-jade">
              {member.role}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-bone">
              {member.name}
            </h3>
            {member.note && (
              <p className="mt-3 text-sm text-silver-dim">{member.note}</p>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
