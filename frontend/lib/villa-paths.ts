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

/** Villas category page; its old URL /villas 301s here (legacy-redirects.ts). */
export const VILLA_PAGES_BASE = "/accommodations/villas";

/** Villa URL segment → room slug, for app/accommodations/villas/[villa]. */
export const VILLA_PAGE_ROOM_SLUGS: Record<string, string> = {
  "4-bedroom-luxury-villa": "luxury-complete-villa",
  "5-bedroom-executive-villa": "rakaposhi-complete-villa",
};

export const VILLA_PATH_OVERRIDES: Record<string, string> = Object.fromEntries([
  ...Object.entries(VILLA_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${VILLA_PAGES_BASE}/${segment}`]),
  ...Object.entries(ROOM_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${ROOM_PAGES_BASE}/${segment}`]),
  ...Object.entries(SUITE_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${SUITE_PAGES_BASE}/${segment}`]),
  ...Object.entries(APARTMENT_PAGE_ROOM_SLUGS).map(([segment, slug]) => [slug, `${APARTMENT_PAGES_BASE}/${segment}`]),
]);

/** Site-relative URL of a stay page, e.g. "/villas/luxury-single-room". */
export function villaPath(slug: string): string {
  return VILLA_PATH_OVERRIDES[slug] ?? `/villas/${encodeURIComponent(slug)}`;
}

/** Room slug of a stay detail page (/villas/<slug> or a moved page), or null for any other path. */
export function staySlugFromPath(pathname: string): string | null {
  const p = pathname.replace(/\/$/, "");
  const moved = Object.entries(VILLA_PATH_OVERRIDES).find(([, path]) => path === p);
  return moved?.[0] ?? p.match(/^\/villas\/([^/]+)/)?.[1] ?? null;
}

/** True for any stay detail page: /villas/<slug> or a moved room, suite, apartment or villa page. */
export function isVillaDetailPath(pathname: string): boolean {
  return staySlugFromPath(pathname) !== null;
}
