import type { JsonLdScript } from "@/lib/seo/himalaya-schema";
import { RESORT_ID, RESORT_REF } from "@/lib/seo/resort-schema";

const SCRIPT_ID = "hv-jsonld-homepage";

const HOME_URL = "https://himalayavillas.com/";
const WEBSITE_ID = `${HOME_URL}#website`;
const WEBPAGE_ID = `${HOME_URL}#webpage`;
const HOME_DESCRIPTION =
  "Himalaya Villas and Resort is a luxury resort hotel in Murree, Bhurban, offering rooms, suites, apartments and private villas.";
const TELEPHONE = "+92-304-5679000";

/**
 * Homepage JSON-LD graph (Resort/Hotel + WebSite + WebPage).
 * Rendered only on the root route `/` (app/page.tsx).
 */
export function buildHomepageJsonLd(): JsonLdScript {
  return {
    id: SCRIPT_ID,
    data: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["Resort", "Hotel"],
          "@id": RESORT_ID,
          name: "Himalaya Villas and Resort",
          url: HOME_URL,
          description: HOME_DESCRIPTION,
          telephone: TELEPHONE,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Himalaya Villas, Bhurban, near Kashmiri Bazar, off Morha",
            addressLocality: "Murree",
            addressRegion: "Punjab",
            postalCode: "47190",
            addressCountry: "PK",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 33.941481,
            longitude: 73.442712,
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: TELEPHONE,
            contactType: "reservations",
          },
          mainEntityOfPage: { "@id": WEBPAGE_ID },
        },
        {
          "@type": "WebSite",
          "@id": WEBSITE_ID,
          url: HOME_URL,
          name: "Himalaya Villas and Resort",
          publisher: RESORT_REF,
          inLanguage: "en",
        },
        {
          "@type": "WebPage",
          "@id": WEBPAGE_ID,
          url: HOME_URL,
          name: "Himalaya Villas and Resort Hotel in Murree, Bhurban",
          description: HOME_DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: RESORT_REF,
          inLanguage: "en",
        },
      ],
    },
  };
}
