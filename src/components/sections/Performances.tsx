import { Section } from "@/components/Section";
import { VideoGallery } from "@/components/VideoGallery";
import { performances, videos } from "@/lib/show-config";

export function Performances() {
  return (
    <Section
      id="performances"
      number="V"
      eyebrow="Highlights"
      heading="Performances"
    >
      {performances.length > 0 ? (
        <>
          <p className="mx-auto mb-16 max-w-2xl text-center font-editorial text-base italic text-silver-dim sm:text-lg">
            Dance, fashion, martial arts, variety — each performance pulled
            from the show and timestamped for easy rewatching.
          </p>
          <VideoGallery
            clips={performances}
            videoId={videos.fullShow.id}
            fallbackTitle={videos.fullShow.title}
            loop
          />
        </>
      ) : (
        <div className="mx-auto max-w-xl rounded-lg border border-dashed border-silver/20 bg-void/40 px-8 py-12 text-center">
          <p className="font-editorial text-xl italic text-bone">
            Performance highlights coming soon
          </p>
          <p className="mt-3 text-sm text-silver-dim">
            Add timestamps to{" "}
            <code className="rounded bg-void px-1.5 py-0.5 text-xs text-mist">
              performances
            </code>{" "}
            in{" "}
            <code className="rounded bg-void px-1.5 py-0.5 text-xs text-mist">
              src/lib/show-config.ts
            </code>
            .
          </p>
        </div>
      )}
    </Section>
  );
}
