/**
 * Guides and blog posts deleted from the site (December 2026 content clean-up). Two outcomes:
 *   - RETIRED_PAGE_REDIRECTS: a live page covers the same subject → 301 (legacy-redirects.ts)
 *   - GONE_PAGE_PATHS: nothing equivalent exists, or deleted for good on request → 410 Gone (proxy.ts)
 * content/allArticles.tsx drops these articles and every link to them, so no page, guide hub,
 * related list or sitemap can show them. To delete another guide, add its path here.
 * Deleted blog posts are also taken out of lib/villa-blog-posts.ts and lib/blog-content.ts.
 */
// Imported by next.config.ts and proxy.ts: keep this file free of "@/" imports.
import type { Article, Block, RelatedItem } from "../../content/types";

/** Deleted path → live replacement. A replacement must never itself redirect or be deleted. */
export const RETIRED_PAGE_REDIRECTS: Readonly<Record<string, string>> = {
  // Stays and dining
  "/villa-with-mountain-view-bhurban": "/accommodations/villas",
  // The article was about the 4-bedroom Himalaya Luxury Villa, despite its URL.
  "/presidential-suite-himalaya-villas-bhurban": "/accommodations/villas/4-bedroom-luxury-villa",
  // The article was about the Executive Room, despite its URL.
  "/serene-valley-cabin-bhurban": "/accommodations/rooms/executive-room",
  "/private-chef-bhurban-murree": "/dining",
  "/pakistan-mountain-food-scene-bhurban": "/dining",
  "/pakistan-food-tourism-mountain-table": "/dining",

  // Hotel comparisons
  "/pc-hotel-bhurban-alternative": "/hotels-in-bhurban-murree",
  "/pc-bhurban-charges-per-night": "/hotels-in-bhurban-murree",
  "/shangrila-murree-alternative": "/hotels-in-bhurban-murree",

  // Seasons and snowfall
  "/murree-in-march": "/best-time-to-visit-murree",
  "/murree-in-may": "/best-time-to-visit-murree",
  "/murree-in-july": "/best-time-to-visit-murree",
  "/murree-in-september": "/best-time-to-visit-murree",
  "/murree-in-october": "/best-time-to-visit-murree",
  "/murree-in-november": "/best-time-to-visit-murree",
  "/murree-in-december": "/murree-bhurban-snowfall-guide",
  "/murree-peak-season-vs-off-season": "/best-time-to-visit-murree",
  "/murree-snowfall-guide": "/murree-bhurban-snowfall-guide",
  "/murree-snowfall-today": "/murree-bhurban-snowfall-guide",
  "/murree-snowfall-season": "/murree-bhurban-snowfall-guide",

  // Places and activities
  "/murree-mall-road-guide": "/murree-tourist-places-guide",
  "/patriata-chairlift-murree-guide": "/things-to-do-in-murree",
  "/mushkpuri-top-nathia-gali-guide": "/things-to-do-in-murree",

  // Events and celebrations
  "/sufi-qawwali-evening-bhurban": "/events/sufi-qawwali-evenings",
  "/pakistan-newlyweds-honeymoon-bhurban": "/events/luxury-honeymoon-packages",
  "/south-asian-wedding-mountain-venue-bhurban": "/wedding-venues-bhurban-murree",
  "/pakistan-wedding-planners-bhurban-venue-guide": "/wedding-venues-bhurban-murree",
  "/pakistan-wedding-industry-destination-bhurban": "/wedding-venues-bhurban-murree",

  // Overseas Pakistanis
  "/pakistani-diaspora-return-trip-guide": "/murree-bhurban-diaspora-guide",
  "/pakistan-global-diaspora-bhurban": "/murree-bhurban-diaspora-guide",
  "/pakistani-american-summer-return-bhurban": "/murree-bhurban-diaspora-guide",
  "/pakistani-australian-diaspora-bhurban": "/murree-bhurban-diaspora-guide",
  "/pakistani-australian-diaspora-bhurban-visit": "/murree-bhurban-diaspora-guide",
  "/pakistani-british-diaspora-bhurban": "/murree-bhurban-diaspora-guide",
  "/pakistan-uk-diaspora-bhurban-summer": "/murree-bhurban-diaspora-guide",
  "/saudi-diaspora-bhurban-summer-return": "/murree-bhurban-diaspora-guide",
  "/pakistan-gcc-community-summer-escape": "/murree-bhurban-diaspora-guide",

  // Blog posts: hotels and rooms
  "/blogs/hotel-room-rent-in-murree": "/accommodations/rooms",
  "/blogs/murree-bhurban-hotel": "/hotels-in-bhurban-murree",
  "/blogs/hotels-in-bhurban-murree-why-bhurban-is-best": "/hotels-in-bhurban-murree",
  "/blogs/murree-resorts-for-rent": "/accommodations",
  "/blogs/book-best-hotel-in-murree": "/accommodations",
  "/blogs/family-apartments-murree-booking-guide": "/accommodations/apartments",

  // Blog posts: villas
  "/blogs/choosing-the-right-villa": "/accommodations/villas",
  "/blogs/villas-in-murree-pakistan-booking-guide": "/accommodations/villas",
  "/blogs/how-to-book-villa-large-family-murree": "/accommodations/villas",
  "/blogs/how-much-does-villa-cost-in-murree": "/accommodations/villas",
  "/blogs/winter-villa-stay-in-murree": "/murree-bhurban-snowfall-guide",
  "/blogs/extended-stays-and-remote-work": "/bhurban-slow-travel-extended-stay",
  "/blogs/why-villas-are-the-ultimate-luxury-stays-in-bhurban": "/accommodations/villas",
  "/blogs/why-people-choose-himalaya-villas-resorts-in-murree": "/about-himalaya-villas-bhurban",
  "/blogs/private-tours-and-walkthroughs": "/virtual-tour",

  // Blog posts: event venues
  "/blogs/wedding-reception-venues-near-me-bhurban-murree": "/wedding-venues-bhurban-murree",
  "/blogs/banquet-hall-in-murree-bhurban": "/events",
  "/blogs/himalaya-villas-function-hall-bhurban-murree": "/events",
  "/blogs/events-venue-himalaya-villas-murree-bhurban": "/events",
  "/blogs/hotels-in-murree-for-events-booking-guide": "/events",
};

/** Deleted paths that answer 410 Gone. */
export const GONE_PAGE_PATHS: ReadonlySet<string> = new Set([
  "/viva-pines-murree-guide",
  "/swiss-cottages-bhurban-guide",
  "/qubed-richmond-nathiagali-guide",
  "/pearl-continental-bhurban-booking",
  "/pc-bhurban-hi-tea-guide",
  "/pc-bhurban-contact-booking",
  "/pc-bhurban-amphitheatre-guide",
  "/tdcp-murree-guide",
  "/teacher-retreat-near-islamabad",
  "/murree-october-half-term",
  "/murree-waterfalls-guide",
  "/south-asian-millennial-travel-bhurban",
  "/south-asia-underrated-mountain-bhurban",
  "/pakistan-venture-builders-startup-studio-sprint",
  "/pakistan-universities-academic-retreat",
  "/pakistan-uhnwi-private-bank-clients-mountain",
  "/pakistan-trade-delegation-bhurban",
  "/pakistan-tourism-overnight-economy",
  "/pakistan-tourism-industry-mistakes",
  "/pakistan-tourism-ambassador-bhurban",
  "/pakistan-textile-exporters-bhurban",
  "/pakistan-telehealth-digital-health-retreat",
  "/pakistan-telecom-sector-mountain-retreat",
  "/pakistan-telecom-industry-retreat",
  "/pakistan-technology-infrastructure-platform-teams",
  "/pakistan-tech-startups-offsite-bhurban",
  "/pakistan-startup-founders-strategy-retreat",
  "/pakistan-startup-ecosystem-retreat",
  "/pakistan-sports-athletes-altitude-training-bhurban",
  "/pakistan-social-entrepreneurs-impact-retreat",
  "/pakistan-social-enterprise-mountain-retreat",
  "/pakistan-senior-travellers-bhurban",
  "/pakistan-road-trip-bhurban-overnight",
  "/pakistan-research-scientists-mountain-retreat",
  "/pakistan-real-estate-sector-mountain-retreat",
  "/pakistan-real-estate-bhurban-investment",
  "/pakistan-private-security-mountain-retreat",
  "/pakistan-private-equity-portfolio-company-sprint",
  "/pakistan-pr-communications-creative-retreat",
  "/pakistan-policy-think-tanks-mountain-laboratory",
  "/pakistan-pioneer-generation-mountain",
  "/pakistan-philanthropy-csr-mountain-retreat",
  "/pakistan-pharmaceutical-sector-retreat",
  "/pakistan-pharmaceutical-sector-mountain-retreat",
  "/pakistan-overseas-workers-ramadan-return",
  "/pakistan-outdoor-adventure-community-base-camp",
  "/pakistan-older-millennials-mountain-reset",
  "/pakistan-musicians-performing-artists-mountain-retreat",
  "/pakistan-mountain-tourism-statistics-murree",
  "/pakistan-mountain-tourism-bhurban-case",
  "/pakistan-mountain-running-community-galyat-base",
  "/pakistan-mountain-property-market-bhurban",
  "/pakistan-mountain-future-bhurban",
  "/pakistan-mountain-economy-galvat-bhurban-success",
  "/pakistan-mountain-at-its-best-bhurban",
  "/pakistan-mountain-adventure-sports-trail-running",
  "/pakistan-most-accessible-mountain-stay",
  "/pakistan-military-veterans-mountain-retreat",
  "/pakistan-micro-tourism-economy-bhurban",
  "/pakistan-mice-industry-bhurban",
  "/pakistan-mental-health-professionals-retreat",
  "/pakistan-medical-tourism-recovery-bhurban",
  "/pakistan-media-production-mountain-location",
  "/pakistan-media-editorial-retreat-bhurban",
  "/pakistan-media-editorial-retreat",
  "/pakistan-luxury-retail-sector-retreat",
  "/pakistan-logistics-supply-chain-mountain-retreat",
  "/pakistan-knowledge-economy-mountain-reset",
  "/pakistan-judiciary-leadership-retreat",
  "/pakistan-journalists-mountain-writing-retreat",
  "/pakistan-it-sector-mountain-retreat",
  "/pakistan-international-development-partners-mountain-retreat",
  "/pakistan-interior-design-community-mountain-reference",
  "/pakistan-infrastructure-sector-mountain-retreat",
  "/pakistan-hospitality-industry-staff-retreat",
  "/pakistan-hospitality-education-bhurban",
  "/pakistan-health-wellness-tourism-mountain",
  "/pakistan-green-hospitality-private-estate",
  "/pakistan-future-next-generation-mountain",
  "/pakistan-forest-heritage-cedar-forests-murree",
  "/pakistan-fmcg-sales-incentive-bhurban",
  "/pakistan-fintech-mountain-sprint",
  "/pakistan-fintech-leadership-retreat",
  "/pakistan-fashion-industry-mountain-retreat",
  "/pakistan-fashion-industry-bhurban-shoot",
  "/pakistan-faith-community-spiritual-retreat",
  "/pakistan-executive-education-mountain",
  "/pakistan-energy-sector-mountain-retreat",
  "/pakistan-digital-nomads-cedar-mountain",
  "/pakistan-developers-remote-work-bhurban",
  "/pakistan-defence-community-mountain-retreat",
  "/pakistan-defence-community-bhurban",
  "/pakistan-cricket-community-mountain-retreat",
  "/pakistan-cricket-bhurban-retreat",
  "/pakistan-corporate-governors-boardroom-mountain",
  "/pakistan-consumer-internet-mountain-sprint",
  "/pakistan-construction-industry-retreat",
  "/pakistan-climate-journalism-bhurban",
  "/pakistan-climate-advocates-mountain-retreat",
  "/pakistan-civil-servants-mountain-retreat",
  "/pakistan-chinese-business-mountain-dinner",
  "/pakistan-charitable-philanthropic-mountain-stewardship",
  "/pakistan-chamber-commerce-mountain-forum",
  "/pakistan-business-travel-bhurban",
  "/pakistan-banking-sector-retreat",
  "/pakistan-aviation-sector-crew-retreat",
  "/pakistan-arts-community-mountain-residency",
  "/pakistan-art-world-collector-mountain-house",
  "/pakistan-agriculture-sector-mountain-retreat",
  "/pakistan-agriculture-export-bhurban",
  "/pakistan-academic-research-retreat",
  "/blogs/amenities-that-matter",
  // Its old /blog/ URL, which would otherwise redirect to the 410 above.
  "/blog/amenities-that-matter",

  // Used to redirect to a guide deleted on 31 December 2026; nothing live covers the same subject.
  "/pakistan-architecture-mountain-estate",
  "/murree-solo-traveller-guide",
  "/stargazing-bhurban-murree",
  "/stargazer-guide-bhurban-cedar-estate",
  "/pakistan-travel-photography-bhurban",
  "/pakistan-hill-stations-guide",
  "/silver-wedding-anniversary-bhurban",
  "/pakistan-international-visitors-bhurban-itinerary",
  "/pakistan-first-time-international-visitor-guide",
  "/pakistan-women-entrepreneurs-mastermind",
  "/pakistan-university-alumni-reunion-bhurban",
  "/pakistan-ngo-sector-burnout-retreat",
  "/pakistan-ngo-development-practitioner-retreat",
  "/pakistan-medical-professional-retreat",
  "/pakistan-medical-professionals-cedar-forest-break",
  "/pakistan-healthcare-workers-retreat",
  "/pakistan-creative-writing-mountain-retreat",
  "/blogs/best-hotel-in-nathiagali-booking-guide",
  "/blog/best-hotel-in-nathiagali-booking-guide",

  // 31 December 2026: permanently deleted on request. Always 410, never a redirect.
  "/adventure-travel-near-islamabad-bhurban",
  "/alpine-family-lodge-bhurban",
  "/alpine-hotel-nathiagali-guide",
  "/anniversary-birthday-bhurban-cedar-estate",
  "/ayubia-chairlift-pipeline-track",
  "/ayubia-national-park-from-bhurban",
  "/baby-shower-venue-islamabad-mountains",
  "/best-place-stay-murree-first-timers",
  "/best-sunrise-view-near-islamabad",
  "/bhurban-birdwatching-guide",
  "/bhurban-birdwatching-wildlife",
  "/bhurban-campfire-bonfire-guide",
  "/bhurban-canadian-pakistani-guide",
  "/bhurban-cedar-estate-eid-weekend-planning",
  "/bhurban-cedar-estate-for-couples",
  "/bhurban-cedar-estate-from-dubai-uae",
  "/bhurban-cedar-estate-from-uk-londo",
  "/bhurban-cedar-estate-from-uk-london",
  "/bhurban-cedar-estate-karachi-argument",
  "/bhurban-cedar-estate-pre-arrival-checklist",
  "/bhurban-cedar-estate-vs-islamabad-marriott",
  "/bhurban-cedar-estate-with-children",
  "/bhurban-cedar-fire-pit-guide",
  "/bhurban-cedar-pine-forest-guide",
  "/bhurban-content-creator-location",
  "/bhurban-december-guide",
  "/bhurban-for-couples",
  "/bhurban-for-couples-maldives-alternative",
  "/bhurban-for-elderly-guests",
  "/bhurban-for-pakistani-diaspora",
  "/bhurban-four-seasons-guide",
  "/bhurban-galyat-comparison",
  "/bhurban-hiking-trails",
  "/bhurban-instagram-photography-spots",
  "/bhurban-mehndi-walima-guide",
  "/bhurban-monsoon-guide",
  "/bhurban-murree-all-distances",
  "/bhurban-murree-famous-visitors-profile",
  "/bhurban-murree-for-families",
  "/bhurban-murree-for-lahore-families",
  "/bhurban-murree-in-february-march",
  "/bhurban-murree-kids-guide",
  "/bhurban-murree-local-tips",
  "/bhurban-murree-outdoor-activities",
  "/bhurban-murree-pakistan-guide",
  "/bhurban-murree-photography-guide",
  "/bhurban-murree-resource-guide",
  "/bhurban-murree-sunrise-sunset",
  "/bhurban-murree-trip-planning-timeline",
  "/bhurban-murree-vs-all-pakistan-hill-stations",
  "/bhurban-murree-wildlife-nature-guide",
  "/bhurban-nikah-package",
  "/bhurban-october-activities",
  "/bhurban-pakistan-history-heritage",
  "/bhurban-photography-guide",
  "/bhurban-photography-shoot-guide",
  "/bhurban-pine-forest-guide",
  "/bhurban-private-estate-vs-pc-hotel",
  "/bhurban-qawwali-evening",
  "/bhurban-snowfall-booking-guide",
  "/bhurban-solo-traveller-guide",
  "/bhurban-stargazing-night-sky",
  "/bhurban-to-naran-route",
  "/bhurban-villa-pricing-guide",
  "/bhurban-vs-galiyat-geography",
  "/bhurban-vs-islamabad-hotel-weekend",
  "/bhurban-vs-malam-jabba",
  "/bhurban-vs-murree-mall-road",
  "/bhurban-vs-murree-what-is-difference",
  "/bhurban-vs-naran",
  "/bhurban-vs-naran-comparison",
  "/bhurban-vs-naran-honeymoon",
  "/bhurban-vs-naran-kaghan",
  "/bhurban-vs-nathia-gali",
  "/bhurban-vs-nathia-gali-families",
  "/bhurban-vs-shangrila-murree",
  "/bhurban-vs-swat-valley",
  "/birdwatching-bhurban-murree",
  "/birthday-escape-couples-islamabad",
  "/blogs/bhurban-mountain-escape",
  "/blog/bhurban-mountain-escape",
  "/blogs/seasons-in-the-hills",
  "/blog/seasons-in-the-hills",
  "/booking-villa-bhurban-faq",
  "/cecil-hotel-murree-alternative",
  "/cedar-estate-dawn-walk-himalaya-villa",
  "/cedar-forest-at-dawn-bhurban-essay",
  "/cedar-forest-educational-guide-bhurban",
  "/chinar-bhurban-guide",
  "/chinar-bhurban-huts-lodges",
  "/chinar-club-bhurban-guide",
  "/corporate-agm-venue-bhurban",
  "/corporate-annual-dinner-venue-bhurban",
  "/corporate-retreat-bhurban-authority",
  "/corporate-retreat-near-islamabad",
  "/corporate-retreats-pakistan-bhurban",
  "/corporate-team-building-bhurban",
  "/corporate-wellness-retreat-bhurban",
  "/corporate/build-stronger-teams-together",
  "/corporate/plan-your-next-corporate-retreat",
  "/corporate/professional-conference-venue",
  "/creative-writing-retreat-bhurban",
  "/doubletree-nathia-gali-guide",
  "/elites-hotel-nathiagali-guide",
  "/extended-family-reunion-bhurban",
  "/family-travel-murree-hills-bhurban",
  "/galiyat-hotels-guide",
  "/galyat-ayubia-guide",
  "/galyat-chain-international-attention",
  "/galyat-produce-murree-hills",
  "/galyat-tourism-pakistan-guide",
  "/gcc-pakistanis-bhurban-mountain-guide",
  "/glamping-vs-bhurban-villa",
  "/government-official-retreat-bhurban",
  "/graduation-celebration-venue-islamabad",
  "/gulf-diaspora-bhurban-summer-visit",
  "/halal-mountain-escape-bhurban",
  "/halal-travel-pakistan-mountain-estates",
  "/haven-resort-bhurban-guide",
  "/hiking-near-murree",
  "/himalaya-villas-bhurban-murree-rest-house",
  "/himalaya-villas-bhurban-reviews",
  "/himalaya-villas-booking-tips",
  "/himalaya-villas-full-estate-buyout",
  "/himalaya-villas-google-reviews",
  "/himalaya-villas-guest-reviews",
  "/himalaya-villas-reviews-guide",
  "/himalaya-villas-unique-experiences",
  "/himalaya-villas-vs-nathia-gali",
  "/himalayan-penthouse-bhurban",
  "/hnw-pakistani-travellers-bhurban",
  "/holiday-grand-resort-bhurban-guide",
  "/holiday-homes-murree",
  "/honeymoon-pakistan-bhurban",
  "/honeymoon-pakistan-murree-hills",
  "/independent-travel-pakistan-bhurban",
  "/international-visitor-bhurban-pakistan",
  "/islamabad-after-dark-vs-mountain-evening",
  "/islamabad-best-kept-secret-bhurban",
  "/islamabad-expat-community-bhurban",
  "/islamabad-expat-diplomatic-mountain-weekend",
  "/islamabad-families-bhurban-weekend",
  "/islamabad-food-scene-bhurban-dining",
  "/islamabad-food-scene-mountain-dining",
  "/islamabad-high-society-weekends-bhurban",
  "/islamabad-murree-expressway-guide",
  "/islamabad-to-bhurban-guide",
  "/islamabad-weekend-escapes-murree-hills",
  "/karachi-honeymoon-bhurban",
  "/karachi-summer-escape-mountains",
  "/karachi-to-murree-guide",
  "/kashmir-point-murree-guide",
  "/lahore-to-murree-bhurban-guide",
  "/last-minute-murree-booking",
  "/letter-to-cedar-forest-bhurban",
  "/lockwood-hotel-murree-alternative",
  "/lockwood-hotel-murree-guide",
  "/long-weekend-escapes-islamabad-ranked",
  "/luxury-private-villa-bhurban-murree",
  "/luxury-travel-pakistan-murree-hills",
  "/luxury-villas-near-islamabad",
  "/luxury-villas-south-asia-emerging-destinations",
  "/marco-polo-murree-alternative",
  "/marco-polo-resort-murree-alternative",
  "/mehndi-dholki-venue-bhurban",
  "/metropole-hotel-murree-alternative",
  "/monal-murree-guide",
  "/mountain-and-city-pakistan-identity",
  "/mountain-and-time-philosophical-essay",
  "/mountain-architecture-pakistan-private-estate",
  "/mountain-as-medicine-mental-health-bhurban",
  "/mountain-dining-bhurban-in-villa",
  "/mountain-life-bhurban-changed-my-pakistan",
  "/mountain-lodges-near-islamabad",
  "/mountain-retreat-medical-professionals",
  "/mountain-weddings-pakistan-bhurban",
  "/mountain-wellness-chronic-stress-bhurban",
  "/movenpick-murree-alternative",
  "/movenpick-murree-guide",
  "/murree-apartment-vs-private-villa",
  "/murree-bhurban-couples-over-50",
  "/murree-bhurban-hotel-booking",
  "/murree-bhurban-in-april",
  "/murree-bhurban-in-december",
  "/murree-bhurban-in-january",
  "/murree-bhurban-in-may-june",
  "/murree-bhurban-in-november",
  "/murree-bhurban-in-october",
  "/murree-bhurban-in-spring",
  "/murree-bhurban-in-summer",
  "/murree-bhurban-itinerary",
  "/murree-bhurban-kids-guide",
  "/murree-bhurban-september-october",
  "/murree-bhurban-tour-package",
  "/murree-day-trip-islamabad",
  "/murree-expressway-guide",
  "/murree-expressway-restaurants",
  "/murree-hill-station-guide",
  "/murree-hill-station-heritage",
  "/murree-hill-station-history-guide",
  "/murree-hills-mountain-cuisine",
  "/murree-hills-pakistan-geography",
  "/murree-hotel-packages",
  "/murree-in-august",
  "/murree-in-autumn",
  "/murree-in-february",
  "/murree-in-june",
  "/murree-in-summer",
  "/murree-pakistan-tourism-guide",
  "/murree-vs-swat-valley",
  "/murree-winter-hiking",
  "/music/reserve-our-concert-venue",
  "/music/reserve-our-cultural-venue",
  "/music/reserve-our-dj-party-venue",
  "/music/reserve-our-live-music-venue",
  "/music/reserve-our-sufi-qawwali-venue",
  "/nathia-gali-cottages-villas",
  "/nathia-gali-day-trip-from-bhurban",
  "/nathia-gali-pakistan-guide",
  "/nathia-gali-things-to-do",
  "/new-year-bhurban-murree",
  "/ngo-team-retreat-bhurban",
  "/nikkah-venue-bhurban",
  "/pakistan-university-alumni-mountain-reunion",
  "/pakistan-women-entrepreneurs-retreat",
  "/pakistan-women-in-tech-mountain-retreat",
  "/pakistan-young-professionals-first-mountain-stay",
  "/pakistan-youth-leadership-mountain-summit",
  "/patriata-chairlift-bhurban",
  "/pc-bhurban-rates-comparison",
  "/pindi-point-murree-guide",
  "/pre-wedding-shoot-bhurban",
  "/private-dining-bhurban-cedar-estate",
  "/private-events-bhurban-cedar-estate",
  "/punjabi-family-gathering-bhurban",
  "/qawwali-evening-bhurban",
  "/qawwali-evening-bhurban-cedar-estate",
  "/rawalpindi-bhurban-mountain-guide",
  "/sustainable-tourism-pakistan-hill-stations",
  "/wedding-venue-near-islamabad",
]);

/** "/Some-Page/" or "some-page" → "/some-page". */
function normalizePath(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return p.length > 1 ? p.replace(/\/+$/, "").toLowerCase() : p;
}

export function isGonePage(path: string): boolean {
  return GONE_PAGE_PATHS.has(normalizePath(path));
}

export function isRetiredPage(path: string): boolean {
  const p = normalizePath(path);
  return GONE_PAGE_PATHS.has(p) || Object.hasOwn(RETIRED_PAGE_REDIRECTS, p);
}

/**
 * Related links without deleted pages: a link to a redirected page points straight at its
 * replacement (unless that is this page, or already listed); a link to a 410 page is dropped.
 */
function liveRelatedItems(items: RelatedItem[], ownPath: string): RelatedItem[] {
  const listed = new Set([ownPath, ...items.map((item) => item.href)]);
  return items.flatMap((item) => {
    if (!item.href || !isRetiredPage(item.href)) return [item];
    const href = RETIRED_PAGE_REDIRECTS[normalizePath(item.href)];
    if (!href || listed.has(href)) return [];
    listed.add(href);
    return [{ ...item, href }];
  });
}

const SITE_ORIGIN = /^(?:https?:)?\/\/(?:www\.)?himalayavillas\.com(?=[/?#]|$)/i;
const ANCHOR = /<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;

/** HTML with links to deleted pages pointed at the replacement, or unwrapped to plain text for a 410 page. */
export function withoutRetiredLinks(html: string): string {
  return html.replace(ANCHOR, (anchor: string, _quote: string, href: string, text: string) => {
    const path = href.trim().replace(SITE_ORIGIN, "").split(/[?#]/)[0];
    if (!path.startsWith("/") || !isRetiredPage(path)) return anchor;
    const replacement = RETIRED_PAGE_REDIRECTS[normalizePath(path)];
    return replacement ? anchor.replace(href, replacement) : text;
  });
}

/** withoutRetiredLinks on every string inside ERP content (page sections, page edits). */
export function withoutRetiredLinksDeep<T>(value: T): T {
  if (typeof value === "string") return withoutRetiredLinks(value) as T;
  if (Array.isArray(value)) return value.map((item) => withoutRetiredLinksDeep(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withoutRetiredLinksDeep(item)])) as T;
  }
  return value;
}

/** Slug → article map without the deleted articles and without links to them. */
export function withoutRetiredArticles(articles: Record<string, Article>): Record<string, Article> {
  return Object.fromEntries(
    Object.entries(articles)
      .filter(([slug]) => !isRetiredPage(slug))
      .map(([slug, article]) => [
        slug,
        {
          ...article,
          blocks: article.blocks.map(
            (block): Block =>
              block.type === "related" && block.items
                ? { ...block, items: liveRelatedItems(block.items, `/${slug}`) }
                : block,
          ),
        },
      ]),
  );
}
