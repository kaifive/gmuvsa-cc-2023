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
      <VideoGallery
        clips={scenes}
        videoId={videos.fullShow.id}
        fallbackTitle={videos.fullShow.title}
      />
    </Section>
  );
}
