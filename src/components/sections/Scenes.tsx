import { Section } from "@/components/Section";
import { VideoGallery } from "@/components/VideoGallery";
import { scenes, videos } from "@/lib/show-config";

export function Scenes() {
  return (
    <Section
      id="scenes"
      number="IV"
      eyebrow="The Archive"
      heading="Scenes"
      className="bg-void-2"
    >
      <p className="mx-auto mb-16 max-w-2xl text-center font-editorial text-base italic text-silver-dim sm:text-lg">
        Every act, scene, and ceremony — click any card to jump straight into
        the full recording at that moment.
      </p>
      <VideoGallery
        clips={scenes}
        videoId={videos.fullShow.id}
        fallbackTitle={videos.fullShow.title}
      />
    </Section>
  );
}
