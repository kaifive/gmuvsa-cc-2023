import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { YouTubeEmbed, VideoPlaceholder } from "@/components/YouTubeEmbed";
import { videos, siteConfig } from "@/lib/show-config";

export const metadata: Metadata = {
  title: "Performances",
  description: `Watch the trailer, the full performance, and every individual scene from ${siteConfig.title}.`,
};

export default function PerformancesPage() {
  const { trailer, fullShow, clips } = videos;

  return (
    <>
      <Nav />
      <main className="flex-1 pt-24">
        {/* Page header */}
        <header className="mx-auto w-full max-w-6xl px-6 pt-10 pb-16 text-center">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-silver transition hover:text-bone"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-silver-dim">
            Performance Archive
          </p>
          <h1 className="font-display text-4xl font-semibold text-chrome sm:text-6xl">
            Watch the Show
          </h1>
          <div className="divider-ornate mx-auto mt-6 w-32" />
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-parchment/80 sm:text-lg">
            From the opening number to the final bow — every moment of{" "}
            {siteConfig.title}, archived for the cast, crew, families, and
            friends who made it happen.
          </p>
        </header>

        {/* Trailer + Full show */}
        <section className="mx-auto w-full max-w-5xl px-6 pb-20">
          <div className="grid grid-cols-1 gap-12">
            <article>
              <h2 className="mb-4 font-display text-xl text-silver">
                {trailer.title}
              </h2>
              {trailer.id ? (
                <YouTubeEmbed id={trailer.id} title={trailer.title} />
              ) : (
                <VideoPlaceholder label="Trailer — coming soon" />
              )}
            </article>

            <article>
              <h2 className="mb-4 font-display text-xl text-silver">
                {fullShow.title}
              </h2>
              {fullShow.id ? (
                <YouTubeEmbed id={fullShow.id} title={fullShow.title} />
              ) : (
                <VideoPlaceholder label="Full performance — coming soon" />
              )}
            </article>
          </div>
        </section>

        {/* Individual clips */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-32">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.32em] text-silver-dim">
              Scene by Scene
            </p>
            <h2 className="font-display text-3xl text-chrome sm:text-4xl">
              Individual Performances
            </h2>
            <div className="divider-ornate mx-auto mt-6 w-24" />
          </div>

          {clips.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {clips.map((clip) => (
                <article key={clip.id}>
                  <YouTubeEmbed id={clip.id} title={clip.title} />
                  <p className="mt-3 font-display text-base text-bone">
                    {clip.title}
                  </p>
                  {clip.performer && (
                    <p className="text-sm text-silver-dim">{clip.performer}</p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-lg border border-dashed border-silver/20 bg-void-2 px-8 py-12 text-center">
              <p className="font-display text-lg text-bone">
                Performance clips coming soon
              </p>
              <p className="mt-2 text-sm text-silver-dim">
                Add YouTube IDs to{" "}
                <code className="rounded bg-void px-1.5 py-0.5 text-xs text-mist">
                  videos.clips
                </code>{" "}
                in <code className="rounded bg-void px-1.5 py-0.5 text-xs text-mist">
                  src/lib/show-config.ts
                </code>{" "}
                and they&apos;ll appear here.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
