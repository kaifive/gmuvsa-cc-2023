"use client";

import { Section } from "@/components/Section";
import { YouTubeEmbed, VideoPlaceholder } from "@/components/YouTubeEmbed";
import { videos } from "@/lib/show-config";

export function Watch() {
  const { trailer, fullShow, clips } = videos;

  return (
    <Section
      id="watch"
      eyebrow="Archive"
      heading="Watch the Show"
      className="bg-void-2"
    >
      <div className="grid grid-cols-1 gap-12">
        {/* Trailer */}
        <div>
          <h3 className="mb-4 font-display text-xl text-silver">{trailer.title}</h3>
          {trailer.id ? (
            <YouTubeEmbed id={trailer.id} title={trailer.title} />
          ) : (
            <VideoPlaceholder label="Trailer video — coming soon" />
          )}
        </div>

        {/* Full show — has its own scroll target */}
        <div id="watch-full">
          <h3 className="mb-4 font-display text-xl text-silver">{fullShow.title}</h3>
          {fullShow.id ? (
            <YouTubeEmbed id={fullShow.id} title={fullShow.title} />
          ) : (
            <VideoPlaceholder label="Full performance recording — coming soon" />
          )}
        </div>

        {/* Performance clips */}
        {clips.length > 0 && (
          <div>
            <h3 className="mb-6 font-display text-xl text-silver">
              Individual Performances
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clips.map((clip) => (
                <div key={clip.id}>
                  <YouTubeEmbed id={clip.id} title={clip.title} />
                  <p className="mt-3 text-sm font-medium text-bone">{clip.title}</p>
                  {clip.performer && (
                    <p className="text-xs text-silver-dim">{clip.performer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
