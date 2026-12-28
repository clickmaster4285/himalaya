/**
 * Public URL of each stay page. Most stays live at /villas/<slug>; the ones listed in
 * VILLA_PATH_OVERRIDES moved and their old /villas/<slug> URL 301s to the new one
 * (legacy-redirects.ts). The room slug itself is unchanged: booking and the backend use it.
 */
// Imported by legacy-redirects.ts (and so by next.config.ts): keep this file free of "@/" imports.

export const SUITE_PAGES_BASE = "/accommodations/suites";

/** Suite URL segment → room slug, for app/accommodations/suites/[suite]. */
export const SUITE_PAGE_ROOM_SLUGS: Record<string, string> = {
  "1-bedroom-luxury-suite": "luxury-suite",
  "2-bedroom-executive-suite": "rakaposhi-executive-suite",
};

export const APARTMENT_PAGES_BASE = "/accommodations/apartments";

/** Apartment URL segment → room slug, for app/accommodations/apartments/[apartment]. */
export const APARTMENT_PAGE_ROOM_SLUGS: Record<string, string> = {
  "2-bedroom-luxury-apartment": "apartment-complete",
};

export const ROOM_PAGES_BASE = "/accommodations/rooms";

/** Room URL segment → room slug, for app/accommodations/rooms/[room]. */
export const ROOM_PAGE_ROOM_SLUGS: Record<string, string> = {
  "executive-room": "rakaposhi-single-executive",
  "luxury-panoramic-view-room": "luxury-single",
  "luxury-pine-view-room": "apartment-single-luxury",
  "luxury-attic-room": "luxury-attic",
};

export const VILLA_PATH_OVERRIDES: Record<string, string> = Object.fromEntries([
  ...Object.entries(ROOM_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${ROOM_PAGES_BASE}/${segment}`]),
  ...Object.entries(SUITE_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${SUITE_PAGES_BASE}/${segment}`]),
  ...Object.entries(APARTMENT_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${APARTMENT_PAGES_BASE}/${segment}`]),
]);

/** Site-relative URL of a stay page, e.g. "/villas/luxury-single-room". */
export function villaPath(slug: string): string {
  return VILLA_PATH_OVERRIDES[slug] ?? `/villas/${encodeURIComponent(slug)}`;
}

/** True for any stay detail page: /villas/<slug> or a moved room, suite or apartment page. */
export function isVillaDetailPath(pathname: string): boolean {
  if (pathname.startsWith("/villas/")) return true;
  const p = pathname.replace(/\/$/, "");
  return Object.values(VILLA_PATH_OVERRIDES).includes(p);
}
