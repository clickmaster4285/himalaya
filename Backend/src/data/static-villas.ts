import type { VillaPublic } from "./villa-types";

/**
 * Default catalog — synced into Mongo on server start / login.
 * Intentionally empty: the previous entries (Alpine Family Lodge, Presidential Suite,
 * Himalayan Penthouse, Garden Villa Retreat, Sunset Suite, Serene Valley Cabin) were not
 * real units. Real units and rates live in the frontend catalog and the Accommodations pages.
 */
export const STATIC_VILLAS: VillaPublic[] = [];

/** Slugs of the removed placeholder units; bootstrap unpublishes any rows previously seeded. */
export const RETIRED_VILLA_SLUGS = [
  "alpine-family-lodge",
  "presidential-suite",
  "himalayan-penthouse",
  "garden-villa-retreat",
  "sunset-suite",
  "serene-valley-cabin",
];
