// lib/stay-page-erp-images.ts
// Server side of ERP image edits on the stay detail pages
// (components/VillaRoomPage.tsx: /accommodations/{rooms,suites,apartments,villas}/…
// and /villas/…): finds the page's published alt / image-file edits (cached,
// tag erp-edited-pages, refreshed by /api/erp-revalidate on publish) so the
// components render them and the HTML response already has them.
//
// The ERP addresses an element by its position in the page, e.g.
//   body > div:nth-of-type(2) > main:nth-of-type(1) > … > img:nth-of-type(1)
// so the selectors below repeat the markup of the components they name. KEEP
// THEM IN SYNC with that markup. If they drift nothing breaks: the override
// is simply not found and the edit is applied in the browser only, as before.
import "server-only";
import { getEditedPage } from "@/lib/erp-edits";
import { imageOverridesBySelector, type ErpImageOverride } from "@/lib/erp-image-overrides";

const nth = (tag: string, n: number) => `${tag}:nth-of-type(${n})`;
const path = (...steps: string[]) => steps.join(" > ");

// components/book-page/StayBookingPreview.tsx: <main> → container → grid → details card.
const CARD = path(nth("main", 1), nth("div", 1), nth("div", 1), nth("section", 1));
/** The main photo (the slider's <img>). */
const MAIN_PHOTO = path(CARD, nth("div", 2), nth("img", 1));
/** Thumbnail buttons under the main photo, 0-based. */
const thumbnail = (index: number) => path(CARD, nth("div", 3), nth("button", index + 1), nth("img", 1));
export const STAY_THUMBNAIL_COUNT = 4;

// components/VillaImageGallery.tsx ("More Views"). In VillaRoomPage it is the second
// <section> after <main>, behind the room's SEO content section.
const galleryImage = (index: number) =>
  path(nth("section", 2), nth("div", 1), nth("div", 2), nth("div", index + 1), nth("img", 1));

/**
 * Selector relative to the page's root element (VillaRoomPage's outer <div>, a
 * child of <body>), or null for a selector that does not start there.
 */
function fromPageRoot(selector: string): string | null {
  const steps = selector.split(" > ");
  if (steps.length < 3 || steps[0] !== "body" || !steps[1].startsWith("div:nth-of-type(")) return null;
  return steps.slice(2).join(" > ");
}

export type StayImageOverrides = {
  /** Main photo. Recorded in the ERP against the first slide; used for that slide only. */
  main: ErpImageOverride | null;
  /** Thumbnails, by position (STAY_THUMBNAIL_COUNT entries). */
  thumbnails: (ErpImageOverride | null)[];
  /** "More Views" gallery images, by position. */
  gallery: (ErpImageOverride | null)[];
};

/** The stay page's ERP image overrides, or null when it has none (or the ERP is unreachable). */
export async function getStayImageOverrides(pagePath: string, galleryCount: number): Promise<StayImageOverrides | null> {
  const page = await getEditedPage(pagePath);
  if (!page) return null;
  const bySelector = new Map<string, ErpImageOverride>();
  for (const [selector, override] of imageOverridesBySelector(page.edits)) {
    const relative = fromPageRoot(selector);
    if (relative) bySelector.set(relative, override);
  }
  if (bySelector.size === 0) return null;
  const find = (selector: string) => bySelector.get(selector) ?? null;
  const overrides: StayImageOverrides = {
    main: find(MAIN_PHOTO),
    thumbnails: Array.from({ length: STAY_THUMBNAIL_COUNT }, (_, i) => find(thumbnail(i))),
    gallery: Array.from({ length: galleryCount }, (_, i) => find(galleryImage(i))),
  };
  const any = overrides.main || overrides.thumbnails.some(Boolean) || overrides.gallery.some(Boolean);
  return any ? overrides : null;
}
