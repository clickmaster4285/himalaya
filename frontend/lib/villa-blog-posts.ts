/** Editorial posts — all focused on the villa experience at Himalaya. */
export type VillaBlogPost = {
  slug: string;
  title: string;
  /** Optional on-page H1 when different from SEO `title`. */
  headline?: string;
  /** Optional exact <title>, emitted as-is without the site brand suffix rewrite. */
  metaTitle?: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  coverImage: string;
  /** Optional direct article URL, e.g. /things-to-do-in-murree */
  href?: string;
  /** When set, primary CTA links to this villa detail page */
  relatedVillaSlug?: string;
};

export const VILLA_BLOG_POSTS: VillaBlogPost[] = [
   {
  slug: "best-places-to-visit-in-murree",
  title: "Best places to visit in Murree",
  excerpt:
    "From lush green hills to scenic viewpoints and charming bazaars — discover the most beautiful spots in Murree for a perfect mountain getaway.",
  date: "2025-12-20",
  readMinutes: 6,
  coverImage: "/assets/best-murree-places.png",
  },

  {
    slug: "thing-to-do-bhurban-murree",
    href: "/things-to-do-in-murree",
    title: "Things to Do Near Bhurban Murree — A Complete Activity Guide",
    excerpt:
      "Patriata, Ayubia, Mall Road, hiking trails, and scenic viewpoints — the essential travel guide for families and guests staying at Himalaya Villas and Resort.",
    date: "2026-04-11",
    readMinutes: 10,
    coverImage: "/assets/blog-bhurban-things-to-do-featured-v2.png",
  },
  {
    slug: "budget-friendly-trip-to-murree",
    title: "Budget Friendly Trip to Murree - Cost & Travel Guide",
    headline: "Budget Friendly Trip to Murree: Affordable Travel Plan & Tips",
    excerpt:
      "Plan a budget-friendly trip to Murree with cheap transport, free attractions & stays from PKR 16,000/night at Himalaya Villas and Resort, Bhurban.",
    date: "2026-09-11",
    readMinutes: 10,
    coverImage: "/assets/murree-valley-view.jpg",
  },
  {
    slug: "resorts-in-murree-for-couples",
    title: "Resorts in Murree for Couples - Himalaya Villas and Resort",
    headline: "Best Resorts in Murree for Couples: A Real Guide to Finding Privacy in the Hills",
    excerpt:
      "Searching for the perfect couples' resort in Murree? Himalaya Villas and Resort offers private terraces, Himalayan views & terrace dining in Bhurban. Reserve today!",
    date: "2026-09-11",
    readMinutes: 9,
    coverImage: "/assets/blog-family-tour-balcony.png",
  },
  {
    slug: "bhurban-mountain-escape",
    title: "Why Bhurban is Pakistan’s most sought-after mountain escape",
    excerpt:
      "Elevation, clean air, and privacy — how our estate pairs alpine calm with five-star hospitality, minutes from Murree.",
    date: "2026-02-12",
    readMinutes: 6,
    coverImage: "/assets/why-villa-view.jpg",
  },
  {
    slug: "seasons-in-the-hills",
    title: "Seasons in the Hills — Murree-Bhurban | Himalaya Villas",
    headline: "Experience Every Season at Himalaya Villas and Resort",
    excerpt:
      "Planning to Murree-Bhurban? See what each season offers, from monsoon greenery to winter snow, and find your ideal stay at Himalaya Villas and Resort.",
    date: "2026-01-18",
    readMinutes: 11,
    coverImage: "/assets/why-villa-garden.jpg",
  },
{
  slug: "himalaya-banquet-hall-bhurban-murree",
  title: "Himalaya Banquet Hall Bhurban Murree: Luxury Event Venue",
  excerpt:
    "Host weddings and events at Himalaya Banquet Hall in Bhurban Murree — elegant setup, mountain views, and full event management services.",
  date: "2026-04-24",
  readMinutes: 9,
  coverImage: "/assets/himalaya-banquet.png",
},
];
