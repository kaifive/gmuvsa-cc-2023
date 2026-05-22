import { siteConfig } from "@/lib/show-config";

/**
 * JSON-LD for a past TheaterEvent. Helps Google show this site in event-archive
 * contexts and surfaces the title, date, venue, and org cleanly in rich results.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TheaterEvent",
    name: siteConfig.title,
    startDate: siteConfig.showDateISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: siteConfig.description,
    location: {
      "@type": "Place",
      name: siteConfig.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Fairfax",
        addressRegion: "VA",
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.org,
      url: siteConfig.url,
    },
    url: siteConfig.url,
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
