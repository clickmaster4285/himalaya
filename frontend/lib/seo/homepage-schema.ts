export type JsonLdScript = {
  id: string;
  data: Record<string, unknown>;
};

const SCRIPT_ID = "hv-jsonld-homepage";

const HOME_URL = "https://himalayavillas.com/";
const HOME_DESCRIPTION =
  "Enjoy a comfortable stay at Himalaya Villas and Resort Hotel in Murree, Bhurban. Choose from rooms, suites, apartments and private villas. Book Now!";

/**
 * Homepage JSON-LD graph (Resort + WebSite + WebPage).
 * Rendered only on the root route `/` (app/page.tsx).
 */
export function buildHomepageJsonLd(): JsonLdScript {
  return {
    id: SCRIPT_ID,
    data: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${HOME_URL}#website`,
          url: HOME_URL,
          name: "Himalaya Villas and Resort",
          publisher: { "@id": `${HOME_URL}#resort` },
          inLanguage: "en",
        },
        {
          "@type": "WebPage",
          "@id": `${HOME_URL}#webpage`,
          url: HOME_URL,
          name: "Himalaya Villas and Resort Hotel in Murree, Bhurban",
          description: HOME_DESCRIPTION,
          isPartOf: { "@id": `${HOME_URL}#website` },
          mainEntity: { "@id": `${HOME_URL}#resort` },
          about: { "@id": `${HOME_URL}#resort` },
          inLanguage: "en",
        },
      ],
    },
  };
}
