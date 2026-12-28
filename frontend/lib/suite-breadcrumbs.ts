import { SUITE_PAGES_BASE } from "@/lib/villa-paths";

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

/**
 * Trail of a suite detail page, or null for any other path. Used for both the visible
 * breadcrumb and the BreadcrumbList schema, so the two always match.
 */
export function suiteDetailBreadcrumbs(pathname: string): Breadcrumb[] | null {
  const path = pathname.replace(/\/$/, "");
  const prefix = `${SUITE_PAGES_BASE}/`;
  if (!path.startsWith(prefix)) return null;
  const label = SUITE_LABELS[path.slice(prefix.length)];
  return label ? [...SUITES_BREADCRUMBS, { label, href: path }] : null;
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
