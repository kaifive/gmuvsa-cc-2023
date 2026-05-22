"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Section } from "@/components/Section";
import { mainCast, sideCast } from "@/lib/show-config";

export function Cast() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <Section id="cast" number="III" eyebrow="Featuring" heading="The Cast">
      {/* Main cast — poster cards with numbered editorial labels */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {mainCast.map((member, i) => (
          <motion.article
            key={member.actor}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.07,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="group flex flex-col"
          >
            {member.bio && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: member.bio!,
                    alt: `${member.actor} as ${member.character}`,
                  })
                }
                className="relative block aspect-[11/17] w-full cursor-pointer overflow-hidden rounded-md bg-void-2 ring-1 ring-silver/15 transition duration-500 hover:ring-mist/50 hover:shadow-[0_25px_60px_-15px_rgba(91,160,217,0.4)]"
                aria-label={`View full poster for ${member.actor}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.bio}
                  alt={`${member.actor} as ${member.character}`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  loading="lazy"
                />
                {/* Editorial number stamp in the top-left */}
                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-sm bg-void/70 px-2 py-1 font-editorial text-xs italic text-bone backdrop-blur-sm">
                  No. {String(i + 1).padStart(2, "0")}
                </span>
                {/* Subtle bottom gradient to anchor the number */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-void/60 to-transparent"
                />
              </button>
            )}

            <div className="mt-5">
              <p className="text-[0.7rem] font-medium tracking-[0.2em] text-bone">
                <span className="uppercase">{member.actor}</span>
                <span className="font-editorial text-sm italic tracking-normal text-silver-dim"> as</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-chrome">
                {member.character}
              </h3>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Side cast — editorial list */}
      <div className="mt-24 sm:mt-32">
        <div className="mb-10 flex items-center justify-center gap-4 text-[0.65rem] font-medium uppercase tracking-[0.4em] text-silver-dim">
          <span aria-hidden className="hairline w-12" />
          <span>Supporting Cast</span>
          <span aria-hidden className="hairline w-12" />
        </div>
        <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-x-12 gap-y-2 sm:grid-cols-2">
          {sideCast.map((member, i) => (
            <li
              key={member.actor}
              className="group flex items-baseline justify-between gap-4 border-b border-silver/10 py-3.5 transition hover:border-silver/30"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-editorial text-sm italic text-silver-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-base text-bone">{member.actor}</span>
              </span>
              <span className="text-right font-editorial text-sm italic text-silver">
                {member.character}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4 py-10 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 cursor-pointer rounded-full border border-silver/20 bg-void-2 p-2 text-silver transition hover:border-mist hover:text-bone"
            aria-label="Close poster"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-lg ring-1 ring-silver/20 shadow-2xl"
          />
        </div>
      )}
    </Section>
  );
}
