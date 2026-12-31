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
    ],
  },
  {
    title: "Company events",
    links: [
      { href: "/events/corporate-retreat-packages", label: "Corporate retreats" },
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
      { href: "/events/private-musical-concerts", label: "Private concerts" },
      { href: "/events/sufi-qawwali-evenings", label: "Sufi qawwali nights" },
      { href: "/events/cultural-shows-acts", label: "Cultural shows" },
      { href: "/events/dj-nights-music-parties", label: "DJ nights" },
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
    title: "Stays and seasons",
    links: [
      { href: "/accommodations", label: "Accommodation at the estate" },
      { href: "/snowfall-in-murree", label: "Snowfall in Murree" },
    ],
  },
];
