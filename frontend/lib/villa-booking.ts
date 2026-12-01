/** Booking link for a stay: the villa page itself carries the dates/guests booking flow. */
export function getVillaBookingHref(villaSlug: string): string {
  return `/villas/${encodeURIComponent(villaSlug)}`;
}
