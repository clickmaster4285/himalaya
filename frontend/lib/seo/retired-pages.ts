/**
 * Guides and blog posts deleted from the site (December 2026 content clean-up). Two outcomes:
 *   - RETIRED_PAGE_REDIRECTS: a live page covers the same subject → 301 (legacy-redirects.ts)
 *   - GONE_PAGE_PATHS: nothing equivalent exists → 410 Gone (proxy.ts)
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
  "/private-chef-bhurban-murree": "/private-dining-bhurban-cedar-estate",
  "/pakistan-mountain-food-scene-bhurban": "/murree-hills-mountain-cuisine",
  "/pakistan-food-tourism-mountain-table": "/murree-hills-mountain-cuisine",
  "/pakistan-architecture-mountain-estate": "/mountain-architecture-pakistan-private-estate",

  // Hotel comparisons
  "/pc-hotel-bhurban-alternative": "/bhurban-private-estate-vs-pc-hotel",
  "/pc-bhurban-charges-per-night": "/pc-bhurban-rates-comparison",
  "/shangrila-murree-alternative": "/bhurban-vs-shangrila-murree",

  // Seasons and snowfall
  "/murree-in-march": "/bhurban-murree-in-february-march",
  "/murree-in-may": "/murree-bhurban-in-may-june",
  "/murree-in-july": "/murree-bhurban-in-summer",
  "/murree-in-september": "/murree-bhurban-september-october",
  "/murree-in-october": "/murree-bhurban-in-october",
  "/murree-in-november": "/murree-bhurban-in-november",
  "/murree-in-december": "/murree-bhurban-in-december",
  "/murree-peak-season-vs-off-season": "/best-time-to-visit-murree",
  "/murree-snowfall-guide": "/murree-bhurban-snowfall-guide",
  "/murree-snowfall-today": "/murree-bhurban-snowfall-guide",
  "/murree-snowfall-season": "/murree-bhurban-snowfall-guide",

  // Places and activities
  "/murree-mall-road-guide": "/bhurban-vs-murree-mall-road",
  "/patriata-chairlift-murree-guide": "/patriata-chairlift-bhurban",
  "/mushkpuri-top-nathia-gali-guide": "/nathia-gali-things-to-do",
  "/murree-solo-traveller-guide": "/bhurban-solo-traveller-guide",
  "/stargazing-bhurban-murree": "/bhurban-stargazing-night-sky",
  "/stargazer-guide-bhurban-cedar-estate": "/bhurban-stargazing-night-sky",
  "/pakistan-travel-photography-bhurban": "/bhurban-photography-guide",
  "/pakistan-hill-stations-guide": "/bhurban-murree-vs-all-pakistan-hill-stations",

  // Events and celebrations
  "/sufi-qawwali-evening-bhurban": "/events/sufi-qawwali-evenings",
  "/silver-wedding-anniversary-bhurban": "/anniversary-birthday-bhurban-cedar-estate",
  "/pakistan-newlyweds-honeymoon-bhurban": "/honeymoon-pakistan-bhurban",
  "/south-asian-wedding-mountain-venue-bhurban": "/wedding-venues-bhurban-murree",
  "/pakistan-wedding-planners-bhurban-venue-guide": "/wedding-venues-bhurban-murree",
  "/pakistan-wedding-industry-destination-bhurban": "/mountain-weddings-pakistan-bhurban",

  // Overseas Pakistanis and international visitors
  "/pakistani-diaspora-return-trip-guide": "/murree-bhurban-diaspora-guide",
  "/pakistan-global-diaspora-bhurban": "/bhurban-for-pakistani-diaspora",
  "/pakistani-american-summer-return-bhurban": "/bhurban-for-pakistani-diaspora",
  "/pakistani-australian-diaspora-bhurban": "/bhurban-for-pakistani-diaspora",
  "/pakistani-australian-diaspora-bhurban-visit": "/bhurban-for-pakistani-diaspora",
  "/pakistani-british-diaspora-bhurban": "/bhurban-cedar-estate-from-uk-london",
  "/pakistan-uk-diaspora-bhurban-summer": "/bhurban-cedar-estate-from-uk-london",
  "/saudi-diaspora-bhurban-summer-return": "/gcc-pakistanis-bhurban-mountain-guide",
  "/pakistan-gcc-community-summer-escape": "/gcc-pakistanis-bhurban-mountain-guide",
  "/pakistan-international-visitors-bhurban-itinerary": "/international-visitor-bhurban-pakistan",
  "/pakistan-first-time-international-visitor-guide": "/international-visitor-bhurban-pakistan",

  // Group retreats with a live guide for the same group
  "/pakistan-women-entrepreneurs-mastermind": "/pakistan-women-entrepreneurs-retreat",
  "/pakistan-university-alumni-reunion-bhurban": "/pakistan-university-alumni-mountain-reunion",
  "/pakistan-ngo-sector-burnout-retreat": "/ngo-team-retreat-bhurban",
  "/pakistan-ngo-development-practitioner-retreat": "/ngo-team-retreat-bhurban",
  "/pakistan-medical-professional-retreat": "/mountain-retreat-medical-professionals",
  "/pakistan-medical-professionals-cedar-forest-break": "/mountain-retreat-medical-professionals",
  "/pakistan-healthcare-workers-retreat": "/mountain-retreat-medical-professionals",
  "/pakistan-creative-writing-mountain-retreat": "/creative-writing-retreat-bhurban",

  // Blog posts: hotels and rooms
  "/blogs/hotel-room-rent-in-murree": "/accommodations/rooms",
  "/blogs/murree-bhurban-hotel": "/hotels-in-bhurban-murree",
  "/blogs/hotels-in-bhurban-murree-why-bhurban-is-best": "/hotels-in-bhurban-murree",
  "/blogs/murree-resorts-for-rent": "/accommodations",
  "/blogs/book-best-hotel-in-murree": "/accommodations",
  "/blogs/family-apartments-murree-booking-guide": "/accommodations/apartments",
  "/blogs/best-hotel-in-nathiagali-booking-guide": "/galiyat-hotels-guide",

  // Blog posts: villas
  "/blogs/choosing-the-right-villa": "/accommodations/villas",
  "/blogs/villas-in-murree-pakistan-booking-guide": "/accommodations/villas",
  "/blogs/how-to-book-villa-large-family-murree": "/booking-villa-bhurban-faq",
  "/blogs/how-much-does-villa-cost-in-murree": "/bhurban-villa-pricing-guide",
  "/blogs/winter-villa-stay-in-murree": "/bhurban-snowfall-booking-guide",
  "/blogs/extended-stays-and-remote-work": "/bhurban-slow-travel-extended-stay",
  "/blogs/why-villas-are-the-ultimate-luxury-stays-in-bhurban": "/luxury-private-villa-bhurban-murree",
  "/blogs/why-people-choose-himalaya-villas-resorts-in-murree": "/himalaya-villas-unique-experiences",
  "/blogs/private-tours-and-walkthroughs": "/virtual-tour",

  // Blog posts: event venues
  "/blogs/wedding-reception-venues-near-me-bhurban-murree": "/wedding-venues-bhurban-murree",
  "/blogs/banquet-hall-in-murree-bhurban": "/events",
  "/blogs/himalaya-villas-function-hall-bhurban-murree": "/events",
  "/blogs/events-venue-himalaya-villas-murree-bhurban": "/events",
  "/blogs/hotels-in-murree-for-events-booking-guide": "/events",
};

/** Deleted paths with no equivalent page: 410 Gone. */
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
