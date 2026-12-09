import type { JsonLdScript } from "@/lib/seo/himalaya-schema";

/** The one lodging entity for the whole site. Every other block links to it by this @id. */
export const RESORT_ID = "https://himalayavillas.com/#resort";
export const RESORT_REF = { "@id": RESORT_ID } as const;

/**
 * Section 9.4: single Resort block, rendered once in the root layout so it is on every page.
 * Do not add Hotel / Resort / LodgingBusiness blocks anywhere else; link to RESORT_REF instead.
 */
export const resortJsonLd: JsonLdScript = {
  id: "hv-jsonld-resort",
  data: {
    "@context": "https://schema.org",
    "@type": "Resort",
    "@id": RESORT_ID,
    name: "Himalaya Villas and Resort",
    url: "https://himalayavillas.com/",
    telephone: "+92 304 567 9000",
    email: "reservations@himalayavillas.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mohra Iswal, near Kashmiri Bazar",
      addressLocality: "Bhurban, Murree",
      addressRegion: "Punjab",
      postalCode: "47190",
      addressCountry: "PK",
    },
    numberOfRooms: 22,
    priceRange: "PKR 16,000 to PKR 229,000 per night",
    sameAs: [
      "https://www.instagram.com/himalayavillas/",
      "https://www.airbnb.com/rooms/1246890100168004963",
      // Google Business Profile (the listing link used for maps across the site).
      "https://maps.app.goo.gl/SzyHVXrCLic2CuvH8",
      // TODO: add the Booking.com listing URL once confirmed (not found anywhere in the codebase).
      "https://www.facebook.com/himalayavillas",
    ],
  },
};
