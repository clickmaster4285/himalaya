import { villaPath } from "@/lib/villa-paths";

/** Booking link for a stay: the villa page itself carries the dates/guests booking flow. */
export function getVillaBookingHref(villaSlug: string): string {
  return villaPath(villaSlug);
}
