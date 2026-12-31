// lib/erp-edits.ts
// Server-only client for ERP "edited pages": published visual edits to
// existing pages on this site (code-owned or ERP-created). Separate from
// lib/cms.ts, which renders pages *created* in the ERP. The browser applies the
// edits (components/cms/ErpPageEdits.tsx) through the app/api/erp-edits proxy;
// the server only uses the SEO fields (withEditedPageSeo).
import "server-only";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { CMS_API_URL, CMS_SITE_DOMAIN, cmsBaseUrl } from "@/lib/cms";
import { withoutRetiredLinksDeep } from "@/lib/seo/retired-pages";
import { absoluteUrl, getSiteOrigin } from "@/lib/seo/site-config";
import { isMergedEditPath, normalizeEditPath, parsePageEdits, type ErpEdit } from "@/lib/erp-edits-shared";
import { VILLA_PAGE_ROOM_SLUGS, VILLA_PAGES_BASE, villaPath } from "@/lib/villa-paths";

export const EDITS_CACHE_TAG = "erp-edited-pages";
// Safety net only: publishes expire the cache immediately via /api/erp-revalidate.
export const EDITS_REVALIDATE_SECONDS = 60;
const EDITS_TIMEOUT_MS = 5000;
// After a failed list fetch, don't retry for this long. Keeps builds and
// requests fast while the ERP is down (failures are never cached by unstable_cache).
const FAILURE_BACKOFF_MS = 30_000;

// Slugs from the list are used to build the page URL; allow only plain paths.
export const EDIT_PATH_REGEX = /^\/[a-z0-9\-._~%/]*$/;

export type EditedPageSeo = {
  title: string;
  metaDescription: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

export type EditedPage = {
  slug: string;
  version: number;
  seo: EditedPageSeo;
  edits: ErpEdit[];
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

async function getJson(url: string): Promise<unknown | null> {
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(EDITS_TIMEOUT_MS) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json();
}

async function fetchEditedPaths(): Promise<string[]> {
  const json = await getJson(`${cmsBaseUrl()}/edited-pages`);
  const pages = obj(obj(json).data).pages;
  if (!Array.isArray(pages)) return [];
  const paths = pages
    .map((p) => normalizeEditPath(str(obj(p).slug)))
    .filter((slug) => EDIT_PATH_REGEX.test(slug));
  return [...new Set(paths)];
}

// The loader format ({ title, seo, patches, operations }): the same data the
// ERP's page-edits.js applies, including added sections, rich text and images.
// `data: null` means the page has no published edits.
async function fetchEditedPage(slug: string): Promise<EditedPage | null> {
  const json = await getJson(`${cmsBaseUrl()}/page-edits?path=${encodeURIComponent(slug)}`);
  const data = json === null ? null : obj(json).data;
  if (!data || typeof data !== "object") return null;
  const page = obj(data);
  const seo = obj(page.seo);
  return {
    slug,
    version: typeof page.version === "number" ? page.version : 0,
    seo: {
      title: str(page.title),
      metaDescription: str(seo.description) || str(seo.metaDescription),
      canonicalUrl: str(seo.canonicalUrl),
      robots: str(seo.robots),
      ogTitle: str(seo.ogTitle),
      ogDescription: str(seo.ogDescription),
      ogImage: str(seo.ogImage),
    },
    // Text edited in the ERP may still link to pages deleted in code.
    edits: withoutRetiredLinksDeep(parsePageEdits(page)),
  };
}

// unstable_cache (as in lib/cms.ts) so 404s are cached too; thrown errors are not.
// Bypassed in development so ERP publishes show on the next navigation.
const isDev = process.env.NODE_ENV === "development";
const cacheOptions = { revalidate: EDITS_REVALIDATE_SECONDS, tags: [EDITS_CACHE_TAG] };
const fetchEditedPathsCached = isDev
  ? fetchEditedPaths
  : unstable_cache(fetchEditedPaths, ["erp-edited-paths", CMS_SITE_DOMAIN], cacheOptions);
const fetchEditedPageCached = isDev
  ? fetchEditedPage
  : unstable_cache(fetchEditedPage, ["erp-edited-page", CMS_SITE_DOMAIN], cacheOptions);

let lastFailureAt = 0;

// `fresh: true` skips the cache and asks the ERP directly. Everything uses the
// cache by default (server-rendered metadata, so pages stay static, and
// /api/erp-edits, so the first answer is fast); /api/erp-revalidate clears it
// on publish. /api/erp-edits?...&fresh=1 is the browser's background re-check,
// which corrects a page if that revalidate call was ever missed.
type FetchOptions = { fresh?: boolean };

/**
 * New path → old path of pages that moved after their edits were published. The ERP
 * stores those edits under the old path, so they apply to the new one until the page
 * is edited in the ERP at its new path (those edits then win).
 */
const MOVED_EDIT_PATHS = new Map<string, string>([
  [VILLA_PAGES_BASE, "/villas"],
  ...Object.values(VILLA_PAGE_ROOM_SLUGS).map((slug): [string, string] => [villaPath(slug), `/villas/${slug}`]),
]);

/** Normalized paths that have published edits, moved pages included under both paths. Empty on any error. */
export async function getEditedPaths(options: FetchOptions = {}): Promise<string[]> {
  const paths = await getPublishedEditPaths(options);
  const moved = [...MOVED_EDIT_PATHS].filter(([to, from]) => paths.includes(from) && !paths.includes(to));
  return [...paths, ...moved.map(([to]) => to)];
}

/**
 * Normalized paths ("/a/b", home "/") as stored in the ERP. Empty on any error.
 * Paths merged into the page source (MERGED_EDIT_PATHS) are left out, so their
 * ERP edits are never applied (filtered after the cache, so it applies at once).
 */
async function getPublishedEditPaths({ fresh = false }: FetchOptions = {}): Promise<string[]> {
  if (!CMS_API_URL || Date.now() - lastFailureAt < FAILURE_BACKOFF_MS) return [];
  try {
    const paths = await (fresh ? fetchEditedPaths() : fetchEditedPathsCached());
    return paths.filter((path) => !isMergedEditPath(path));
  } catch (error) {
    lastFailureAt = Date.now();
    if (isDev) console.warn("[erp-edits] failed to fetch edited pages list:", error);
    return [];
  }
}

/**
 * Published edits for a URL path, or null when there are none (or the ERP is
 * unreachable). Checks the list first, so unedited paths never hit the
 * per-page endpoint.
 */
export async function getEditedPage(path: string, options: FetchOptions = {}): Promise<EditedPage | null> {
  return (await getEditedPageResult(path, options)).page;
}

/**
 * Like getEditedPage, but also says whether the ERP answered (`ok: false` on a
 * network error, 5xx or the failure backoff). Lets /api/erp-edits tell "no
 * edits" apart from "ERP unreachable", so open pages keep their edits during
 * an outage instead of reverting to the original.
 * `fresh: true` makes one ERP request, not the list and then the page:
 * page-edits answers `data: null` for a page without edits.
 */
export async function getEditedPageResult(
  path: string,
  { fresh = false }: FetchOptions = {},
): Promise<{ page: EditedPage | null; ok: boolean }> {
  const slug = normalizeEditPath(path);
  // Merged paths never get ERP edits (getPublishedEditPaths leaves them out too).
  if (!EDIT_PATH_REGEX.test(slug) || isMergedEditPath(slug)) return { page: null, ok: true };
  if (!CMS_API_URL) return { page: null, ok: true };
  const movedFrom = MOVED_EDIT_PATHS.get(slug);
  try {
    if (fresh) {
      // A moved page not yet edited at its new path costs a second request, for its old path.
      const page = await fetchEditedPage(slug);
      if (page || !movedFrom || isMergedEditPath(movedFrom)) return { page, ok: true };
      return { page: await fetchEditedPage(movedFrom), ok: true };
    }
    const paths = await getPublishedEditPaths();
    if (Date.now() - lastFailureAt < FAILURE_BACKOFF_MS) return { page: null, ok: false };
    const stored = paths.includes(slug) ? slug : movedFrom;
    if (!stored || !paths.includes(stored)) return { page: null, ok: true };
    return { page: await fetchEditedPageCached(stored), ok: true };
  } catch (error) {
    if (isDev) console.warn(`[erp-edits] failed to fetch edited page ${slug}:`, error);
    return { page: null, ok: false };
  }
}

/** Absolute canonical on this site, or "" when the ERP value points elsewhere. */
function siteCanonical(value: string): string {
  if (!value) return "";
  if (value.startsWith("/") && !value.startsWith("//")) return EDIT_PATH_REGEX.test(value) ? absoluteUrl(value) : "";
  try {
    const url = new URL(value);
    const site = new URL(getSiteOrigin());
    if (!/^https?:$/.test(url.protocol) || url.hostname.replace(/^www\./, "") !== site.hostname) return "";
    return absoluteUrl(url.pathname);
  } catch {
    return "";
  }
}

/**
 * Overlays an edited page's SEO fields on a route's own metadata. Only fields
 * the edited page actually sets are replaced; everything else is untouched.
 */
export async function withEditedPageSeo(path: string, metadata: Metadata): Promise<Metadata> {
  const page = await getEditedPage(path);
  if (!page) return metadata;
  const { seo } = page;
  const ogImage = /^https?:\/\//i.test(seo.ogImage) ? seo.ogImage : "";
  // A moved page's ERP canonical may still be its old URL, which now redirects: keep the route's own.
  const erpCanonical = siteCanonical(seo.canonicalUrl);
  const movedFrom = MOVED_EDIT_PATHS.get(normalizeEditPath(path));
  const canonical = movedFrom && erpCanonical.replace(/\/$/, "") === absoluteUrl(movedFrom) ? "" : erpCanonical;
  const hasOg = Boolean(seo.ogTitle || seo.ogDescription || ogImage);

  return {
    ...metadata,
    ...(seo.title ? { title: seo.title } : {}),
    ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
    ...(seo.robots ? { robots: seo.robots } : {}),
    ...(canonical ? { alternates: { ...metadata.alternates, canonical } } : {}),
    ...(hasOg
      ? {
          openGraph: {
            ...metadata.openGraph,
            ...(seo.ogTitle ? { title: seo.ogTitle } : {}),
            ...(seo.ogDescription ? { description: seo.ogDescription } : {}),
            ...(ogImage ? { images: [ogImage] } : {}),
          },
          twitter: {
            ...metadata.twitter,
            ...(seo.ogTitle ? { title: seo.ogTitle } : {}),
            ...(seo.ogDescription ? { description: seo.ogDescription } : {}),
            ...(ogImage ? { images: [ogImage] } : {}),
          },
        }
      : {}),
  };
}
