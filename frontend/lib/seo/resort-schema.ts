/**
 * The one lodging entity for the whole site. It is defined only in the homepage graph
 * (lib/seo/homepage-schema.ts); every other block links to it by this @id.
 * Do not add Hotel / Resort / LodgingBusiness blocks anywhere else; use RESORT_REF instead.
 */
export const RESORT_ID = "https://himalayavillas.com/#resort";
export const RESORT_REF = { "@id": RESORT_ID } as const;
