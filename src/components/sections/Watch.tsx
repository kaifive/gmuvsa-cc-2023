import Link from "next/link";
import { ArrowUpRight, Film } from "lucide-react";
import { Section } from "@/components/Section";
import { videos } from "@/lib/show-config";

/**
 * Home-page teaser. The full performance archive lives at /performances —
 * this section invites the visitor over with a card linking there.
 */
export function Watch() {
  const clipCount = videos.clips.length;

  return (
    <Section
      id="watch"
      eyebrow="The Archive"
      heading="Every Scene, Every Performance"
      className="bg-void-2"
    >
      <div className="mx-auto max-w-3xl">
        <Link
          href="/performances"
          className="group block overflow-hidden rounded-xl border border-silver/15 bg-gradient-to-br from-void to-void-3 p-10 transition hover:border-mist/50 hover:shadow-[0_30px_80px_-20px_rgba(91,160,217,0.25)]"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-jade/30 bg-jade/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-jade">
                <Film className="h-3 w-3" />
                Performance Archive
              </div>
              <h3 className="font-display text-3xl font-semibold text-bone sm:text-4xl">
                Watch the full show, the trailer, and every individual
                performance.
              </h3>
              <p className="mt-4 text-base text-parchment/80">
                Every dance number, fight scene, and musical performance from
                opening night — bundled together in one place for the cast,
                crew, family, and friends to revisit.
                {clipCount > 0 && (
                  <>
                    {" "}
                    <span className="text-silver">{clipCount} clips currently uploaded.</span>
                  </>
                )}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mist transition group-hover:gap-3">
                Open the archive
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </Section>
  );
}
