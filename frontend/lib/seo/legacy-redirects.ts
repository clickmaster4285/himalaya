/**
 * Exact-path permanent redirects outside the intent families. next.config.ts serves them and the
 * sitemaps leave them out, so no sitemap lists a URL that redirects (HIM-TECH-0006 T2).
 */
// Imported by next.config.ts: keep this file free of "@/" imports.
import { VILLA_PAGES_BASE, VILLA_PATH_OVERRIDES } from "../villa-paths";
import { RETIRED_PAGE_REDIRECTS } from "./retired-pages";

/** Replaces the deleted "Why villas are the ultimate luxury stays" post and its older URLs. */
const LUXURY_VILLA_GUIDE = "/luxury-private-villa-bhurban-murree";

export const legacyRedirects: { source: string; destination: string; permanent: true }[] = [
  { source: "/villas-in-bhurban-murree", destination: LUXURY_VILLA_GUIDE, permanent: true },
  { source: "/book-now", destination: "/accommodations", permanent: true },
  { source: "/journal", destination: "/blogs", permanent: true },
  { source: "/about", destination: "/about-himalaya-villas-bhurban", permanent: true },
  { source: "/services", destination: "/", permanent: true },
  { source: "/gallery", destination: "/our-gallery", permanent: true },
  // One hop from every old form of this deleted post to its replacement.
  { source: "/Why-Villas-are-the-ultimate-luxury-stays-in-Bhurban", destination: LUXURY_VILLA_GUIDE, permanent: true },
  { source: "/why-villas-are-the-ultimate-luxury-stays-in-bhurban", destination: LUXURY_VILLA_GUIDE, permanent: true },
  // Old internal links that returned 404.
  { source: "/blogs/hotels-in-bhurban-murree", destination: "/hotels-in-bhurban-murree", permanent: true },
  { source: "/murree-bhurban-ramadan", destination: "/bhurban-cedar-estate-eid-weekend-planning", permanent: true },
  // The ERP page /blogs/hotel-vs-resort links here three times; the post lives under /blogs.
  { source: "/what-is-a-resort", destination: "/blogs/what-is-a-resort", permanent: true },
  // Event types merged into the offering they belong to (HIM-CONTENT-0004).
  { source: "/events/live-band-performances", destination: "/events/private-musical-concerts", permanent: true },
  { source: "/events/team-building-retreats", destination: "/events/corporate-retreat-packages", permanent: true },
  { source: "/events/digital-detox-experiences", destination: "/events/yoga-meditation-retreats", permanent: true },
  { source: "/events/health-fitness-camps", destination: "/experience", permanent: true },
  { source: "/events/holistic-healing-programs", destination: "/experience", permanent: true },
  // Spa pages removed: spa treatments are not offered.
  { source: "/events/spa-relaxation-escapes", destination: "/experience", permanent: true },
  { source: "/mountain-spa-bhurban", destination: "/experience", permanent: true },
  // Placeholder villa units that never existed.
  { source: "/villas/alpine-family-lodge", destination: "/accommodations", permanent: true },
  { source: "/villas/presidential-suite", destination: "/accommodations", permanent: true },
  { source: "/villas/himalayan-penthouse", destination: "/accommodations", permanent: true },
  { source: "/villas/garden-villa-retreat", destination: "/accommodations", permanent: true },
  { source: "/villas/sunset-suite", destination: "/accommodations", permanent: true },
  { source: "/villas/serene-valley-cabin", destination: "/accommodations", permanent: true },
  // Standalone pages and posts consolidated into their event pages / canonical post.
  { source: "/corporate-retreats", destination: "/events/corporate-retreat-packages", permanent: true },
  { source: "/corporate-hotels-murree-bhurban", destination: "/events/conferences-seminars", permanent: true },
  { source: "/birthday-party-venue-near-islamabad-mountains", destination: "/events/milestone-birthdays", permanent: true },
  { source: "/eid-at-bhurban-cedar-estate", destination: "/events/eid-gatherings-family-reunions", permanent: true },
  { source: "/blogs/himalaya-banquet-hall-bhurban-murree", destination: "/events", permanent: true },
];

/** 301 (not 308) for these two hub duplicates, as the register asked. */
export const legacyRedirects301: {
  source: string;
  destination: string;
  statusCode: 301;
  missing?: { type: "query"; key: string }[];
}[] = [
  // The booking page moved. The old ?villa=/adults=/children=/rooms= URLs stay 404 (proxy.ts).
  {
    source: "/book/stay",
    destination: "/book-your-stay",
    statusCode: 301,
    missing: ["villa", "adults", "children", "rooms"].map((key) => ({ type: "query" as const, key })),
  },
  // The Villas category page moved under /accommodations.
  { source: "/villas", destination: VILLA_PAGES_BASE, statusCode: 301 },
  // Villa, room, suite and apartment pages moved under /accommodations (lib/villa-paths.ts):
  // /villas/luxury-complete-villa → /accommodations/villas/4-bedroom-luxury-villa,
  // /villas/rakaposhi-complete-villa → /accommodations/villas/5-bedroom-executive-villa,
  // /villas/rakaposhi-single-executive → /accommodations/rooms/executive-room,
  // /villas/luxury-single → /accommodations/rooms/luxury-panoramic-view-room,
  // /villas/apartment-single-luxury → /accommodations/rooms/luxury-pine-view-room,
  // /villas/luxury-attic → /accommodations/rooms/luxury-attic-room,
  // /villas/luxury-suite → /accommodations/suites/1-bedroom-luxury-suite,
  // /villas/rakaposhi-executive-suite → /accommodations/suites/2-bedroom-executive-suite,
  // /villas/apartment-complete → /accommodations/apartments/2-bedroom-luxury-apartment.
  ...Object.entries(VILLA_PATH_OVERRIDES).map(([slug, destination]) => ({
    source: `/villas/${slug}`,
    destination,
    statusCode: 301 as const,
  })),
  // The Luxury Panoramic View Room's previous URL under /accommodations/rooms.
  { source: "/accommodations/rooms/luxury-room", destination: "/accommodations/rooms/luxury-panoramic-view-room", statusCode: 301 },
  { source: "/booking", destination: "/accommodations", statusCode: 301 },
  { source: "/experiences", destination: "/experience", statusCode: 301 },
  // Section 9.2: old pages merged into the main event pages.
  { source: "/weddings/nikkah-and-wedding-celebrations-in-the-hills", destination: "/events/nikah-wedding-reception", statusCode: 301 },
  { source: "/milestone-birthday-bhurban", destination: "/events/milestone-birthdays", statusCode: 301 },
  { source: "/family-celebrations/celebrate-your-milestone-moment", destination: "/events/milestone-birthdays", statusCode: 301 },
  { source: "/eid-holiday-package-bhurban-murree", destination: "/events/eid-gatherings-family-reunions", statusCode: 301 },
  { source: "/eid-ul-adha-bhurban", destination: "/events/eid-gatherings-family-reunions", statusCode: 301 },
  // Section 9.1: school and group trips are no longer offered on the site.
  { source: "/school-trips", destination: "/events", statusCode: 301 },
  { source: "/murree-school-group-bhurban", destination: "/events", statusCode: 301 },
  { source: "/islamabad-international-school-bhurban", destination: "/events", statusCode: 301 },
  { source: "/pakistan-school-leadership-retreat", destination: "/events", statusCode: 301 },
  { source: "/pakistan-private-schools-mountain-retreat", destination: "/events", statusCode: 301 },
  { source: "/environmental-education-bhurban-field-trip", destination: "/events", statusCode: 301 },
  // Old root-level URL of the deleted /blogs/book-best-hotel-in-murree post.
  { source: "/book-best-hotel-in-murree", destination: "/accommodations", statusCode: 301 },
  // Deleted guides and posts that have a live equivalent (retired-pages.ts); the others answer 410
  // in proxy.ts. Posts are also redirected from /blog/…, which would otherwise hop through /blogs/….
  ...Object.entries(RETIRED_PAGE_REDIRECTS).flatMap(([source, destination]) =>
    [source, ...(source.startsWith("/blogs/") ? [source.replace("/blogs/", "/blog/")] : [])].map((from) => ({
      source: from,
      destination,
      statusCode: 301 as const,
    })),
  ),
];

const REDIRECT_SOURCES = new Set(
  [...legacyRedirects, ...legacyRedirects301].map((r) => r.source.toLowerCase()),
);

export function isLegacyRedirectSource(path: string): boolean {
  return REDIRECT_SOURCES.has(path.toLowerCase());
}
