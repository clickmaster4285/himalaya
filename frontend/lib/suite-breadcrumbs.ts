import {
  APARTMENT_PAGES_BASE,
  ROOM_PAGES_BASE,
  SUITE_PAGES_BASE,
  VILLA_PAGES_BASE,
} from "@/lib/villa-paths";

export type Breadcrumb = { label: string; href: string };

/** Breadcrumb label of each suite page, by URL segment (see SUITE_PAGE_ROOM_SLUGS). */
const SUITE_LABELS: Record<string, string> = {
  "1-bedroom-luxury-suite": "1-Bedroom Luxury Suite",
  "2-bedroom-executive-suite": "2-Bedroom Executive Suite",
};

/** Trail of the Suites category page. */
export const SUITES_BREADCRUMBS: Breadcrumb[] = [
  { label: "Home", href: "/" },
  { label: "Accommodations", href: "/accommodations" },
  { label: "Suites", href: SUITE_PAGES_BASE },
];

/** Breadcrumb label of each room page, by URL segment (see ROOM_PAGE_ROOM_SLUGS). */
const ROOM_LABELS: Record<string, string> = {
  "executive-room": "Executive Room",
  "luxury-panoramic-view-room": "Luxury Panoramic View Room",
  "luxury-pine-view-room": "Luxury Pine View Room",
  "luxury-attic-room": "Luxury Attic Room",
};

/** Trail of the Rooms category page. */
export const ROOMS_BREADCRUMBS: Breadcrumb[] = [
  { label: "Home", href: "/" },
  { label: "Accommodations", href: "/accommodations" },
  { label: "Rooms", href: ROOM_PAGES_BASE },
];

/** Breadcrumb label of each apartment page, by URL segment (see APARTMENT_PAGE_ROOM_SLUGS). */
const APARTMENT_LABELS: Record<string, string> = {
  "2-bedroom-luxury-apartment": "2-Bedroom Luxury Apartment",
};

/** Trail of the Apartments category page. */
export const APARTMENTS_BREADCRUMBS: Breadcrumb[] = [
  { label: "Home", href: "/" },
  { label: "Accommodations", href: "/accommodations" },
  { label: "Apartments", href: APARTMENT_PAGES_BASE },
];

/** Breadcrumb label of each villa page, by URL segment (see VILLA_PAGE_ROOM_SLUGS). */
const VILLA_LABELS: Record<string, string> = {
  "4-bedroom-luxury-villa": "4-Bedroom Luxury Villa",
  "5-bedroom-executive-villa": "5-Bedroom Executive Villa",
};

/** Trail of the Villas category page. */
export const VILLAS_BREADCRUMBS: Breadcrumb[] = [
  { label: "Home", href: "/" },
  { label: "Accommodations", href: "/accommodations" },
  { label: "Villas", href: VILLA_PAGES_BASE },
];

/**
 * Full trail of a suite, room, apartment or villa detail page, or null for any path without one. Used for both
 * the visible breadcrumb and the BreadcrumbList schema, so the two always match.
 */
export function stayDetailBreadcrumbs(pathname: string): Breadcrumb[] | null {
  const path = pathname.replace(/\/$/, "");
  const segment = path.slice(path.lastIndexOf("/") + 1);
  const parent = path.slice(0, path.lastIndexOf("/"));
  if (parent === SUITE_PAGES_BASE && SUITE_LABELS[segment]) {
    return [...SUITES_BREADCRUMBS, { label: SUITE_LABELS[segment], href: path }];
  }
  if (parent === ROOM_PAGES_BASE && ROOM_LABELS[segment]) {
    return [...ROOMS_BREADCRUMBS, { label: ROOM_LABELS[segment], href: path }];
  }
  if (parent === APARTMENT_PAGES_BASE && APARTMENT_LABELS[segment]) {
    return [...APARTMENTS_BREADCRUMBS, { label: APARTMENT_LABELS[segment], href: path }];
  }
  if (parent === VILLA_PAGES_BASE && VILLA_LABELS[segment]) {
    return [...VILLAS_BREADCRUMBS, { label: VILLA_LABELS[segment], href: path }];
  }
  return null;
}

/** schema.org ListItems for a trail. */
export function breadcrumbListItems(crumbs: Breadcrumb[], origin: string) {
  return crumbs.map(({ label, href }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    item: `${origin}${href}`,
  }));
}
