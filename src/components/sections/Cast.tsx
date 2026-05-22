"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";
import { mainCast, sideCast } from "@/lib/show-config";

export function Cast() {
  return (
    <Section id="cast" eyebrow="Featuring" heading="The Cast">
      {/* Main cast — large cards with bio link */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mainCast.map((member, i) => (
          <motion.article
            key={member.actor}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-lg border border-silver/10 bg-gradient-to-br from-void-2 to-void-3 p-7 transition hover:border-mist/40"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-mist/0 blur-2xl transition group-hover:bg-mist/20" />

            <p className="text-xs font-medium uppercase tracking-[0.24em] text-jade">
              {member.character}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-bone">
              {member.actor}
            </h3>

            {member.bio && (
              <a
                href={member.bio}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-mist transition hover:text-bone"
              >
                View Bio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </motion.article>
        ))}
      </div>

      {/* Side cast — compact list */}
      <div className="mt-20">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.32em] text-silver-dim">
          Supporting Cast
        </p>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-2">
          {sideCast.map((member) => (
            <li
              key={member.actor}
              className="flex items-baseline justify-between gap-4 border-b border-silver/10 pb-3"
            >
              <span className="font-display text-base text-bone">{member.actor}</span>
              <span className="text-sm text-silver-dim text-right">{member.character}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
