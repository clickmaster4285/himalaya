/**
 * HIM-ARCH-0001: service and landing pages that were in the sitemap but had no internal link.
 * Listed on /guides so each one is reachable within three clicks of the homepage.
 */
export const ESTATE_PAGE_GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Weddings",
    links: [
      { href: "/weddings", label: "Weddings at the estate" },
      { href: "/weddings/mehndi-celebrations", label: "Mehndi celebrations" },
      { href: "/weddings/barat-celebrations", label: "Barat celebrations" },
      { href: "/weddings/walima-and-wedding-dinner", label: "Walima and wedding dinner" },
      { href: "/weddings/engagement-ceremonies", label: "Engagement ceremonies" },
      { href: "/weddings/dholki-and-bridal-shower", label: "Dholki and bridal shower" },
      { href: "/wedding-venue-near-islamabad", label: "Wedding venue near Islamabad" },
    ],
  },
  {
    title: "Company events",
    links: [
      { href: "/events/corporate-retreat-packages", label: "Corporate retreats" },
      { href: "/corporate/plan-your-next-corporate-retreat", label: "Plan a corporate retreat" },
      { href: "/corporate/build-stronger-teams-together", label: "Team building" },
      { href: "/corporate/professional-conference-venue", label: "Conference venue" },
      { href: "/events/conferences-seminars", label: "Corporate stays in Murree and Bhurban" },
    ],
  },
  {
    title: "Family celebrations",
    links: [
      { href: "/events/milestone-birthdays", label: "Milestone birthdays" },
    ],
  },
  {
    title: "Music and culture",
    links: [
      { href: "/music/reserve-our-live-music-venue", label: "Live music evenings" },
      { href: "/music/reserve-our-concert-venue", label: "Private concerts" },
      { href: "/music/reserve-our-sufi-qawwali-venue", label: "Sufi qawwali nights" },
      { href: "/music/reserve-our-cultural-venue", label: "Cultural shows" },
      { href: "/music/reserve-our-dj-party-venue", label: "DJ nights" },
    ],
  },
  {
    title: "Dining and experiences",
    links: [
      { href: "/dining", label: "Dining at the estate" },
      { href: "/experiences/dining", label: "Private dining" },
      { href: "/experiences/adventure", label: "Adventure experiences" },
      { href: "/experiences/creative", label: "Creative workshops" },
      { href: "/experiences/media", label: "Photo and video" },
      { href: "/adventure-games", label: "Adventure games" },
    ],
  },
  {
    title: "Stays and rates",
    links: [
      { href: "/holiday-homes-murree", label: "Holiday homes in Murree" },
      { href: "/himalaya-villas-bhurban-murree-rest-house", label: "Bhurban rest house" },
      { href: "/murree-hotel-packages", label: "Murree hotel packages" },
      { href: "/snowfall-in-murree", label: "Snowfall in Murree" },
      { href: "/luxury-travel-pakistan-murree-hills", label: "Luxury travel in the Murree Hills" },
      { href: "/blogs/why-villas-are-the-ultimate-luxury-stays-in-bhurban", label: "Why villas suit Bhurban" },
    ],
  },
];
