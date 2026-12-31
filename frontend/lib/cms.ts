// lib/cms.ts
// Server-only client for the ClickMasters ERP CMS public (read-only) API:
// pages *created* in the ERP Page Creation module. Edits to existing pages
// (ERP Page Editing) live in lib/erp-edits.ts.
//
// The public API only ever returns the *published* snapshot of a page, so
// drafts / unpublished pages come back as 404 and are never rendered here.
import "server-only";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { isRetiredPage, withoutRetiredLinksDeep } from "@/lib/seo/retired-pages";
import { getSiteOrigin } from "@/lib/seo/site-config";

import { CMS_API_URL, CMS_SITE_DOMAIN, cmsBaseUrl } from "@/lib/erp-config";
import { getDeletedPathsForRender, pathOfSiteUrl } from "@/lib/erp-deleted-pages-server";
import { normalizeEditPath } from "@/lib/erp-edits-shared";

export { CMS_API_URL, CMS_SITE_DOMAIN, cmsBaseUrl };

/** Cache tag expired by /api/erp-revalidate when the ERP publishes. */
export const CMS_CACHE_TAG = "cms-page";
// Safety net only: publishes expire the cache immediately through
// /api/erp-revalidate. This bounds staleness if that webhook is not configured.
export const CMS_REVALIDATE_SECONDS = 300;
const CMS_TIMEOUT_MS = 5000;

// Same format the ERP stores (validSlug): "/segment" or "/nested/segment".
const SLUG_REGEX = /^(\/[a-z0-9_-]+)+$/;
const MAX_SLUG_LENGTH = 512;

export const isCmsSlug = (slug: string) => slug.length <= MAX_SLUG_LENGTH && SLUG_REGEX.test(slug);

export type CmsSettings = Record<string, unknown>;

export type CmsSection = {
  id: string;
  type: string;
  order: number;
  content: Record<string, unknown>;
  settings: CmsSettings;
};

export type CmsSeo = {
  title: string;
  metaDescription: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  focusKeyword: string;
  /** SEO keywords from the ERP (meta keywords). */
  keywords: string[];
  /** Custom JSON-LD blocks entered in the ERP, output as-is on the page. */
  schema: Record<string, unknown>[];
  twitterHandle: string;
};

/** Published pages the ERP attaches for Blog Posts / Related Posts sections. */
export type CmsPostSummary = {
  title: string;
  url: string;
  pageType: string;
  excerpt: string;
  image: string;
  publishedAt: string;
};

export type CmsPage = {
  title: string;
  slug: string;
  pageType: string;
  featuredImage: string;
  publishedAt: string;
  sections: CmsSection[];
  seo: CmsSeo;
  posts: CmsPostSummary[];
};

export type CmsPageSummary = {
  title: string;
  slug: string;
  pageType: string;
  publishedAt: string;
  /** Last change in the ERP (sitemap lastmod). */
  updatedAt: string;
  noindex: boolean;
};

/** An ERP blog page as a card on the /blogs listing (same shape as the site's own posts). */
export type CmsBlogCard = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  coverImage: string;
};

/**
 * Fetches one published page by slug (e.g. "/winter-packages").
 * Returns null when the page doesn't exist / isn't published, or when the
 * ERP is unreachable — callers show the normal not-found page in both cases,
 * so an ERP outage never crashes the site (or a build).
 */
export async function getCmsPage(slug: string): Promise<CmsPage | null> {
  // Paths deleted in code never render again, even if the ERP publishes a page there.
  if (!isCmsSlug(slug) || isRetiredPage(slug)) return null;
  if (!CMS_API_URL) {
    console.error("[cms] CMS_API_URL is not set");
    return null;
  }
  try {
    // Page Delete Requests: proxy.ts already answers 410 for deleted paths;
    // this keeps a deleted ERP page from rendering even if the proxy is skipped,
    // and drops deleted pages from the ERP-attached post cards.
    const [page, deleted] = await Promise.all([fetchCmsPageCached(slug), getDeletedPathsForRender()]);
    if (!page || deleted.has(normalizeEditPath(slug))) return null;
    const live = (url: unknown) => {
      const path = pathOfSiteUrl(typeof url === "string" ? url : "");
      return path === null || !(deleted.has(path) || isRetiredPage(path));
    };
    return {
      ...page,
      posts: page.posts.filter((post) => live(post.url)),
      // Hand-picked posts (Blog Posts / Related Posts, mode "manual") lose deleted pages too.
      sections: page.sections.map((section) =>
        section.content.mode === "manual" && Array.isArray(section.content.items)
          ? {
              ...section,
              content: {
                ...section.content,
                items: section.content.items.filter(
                  (item) => !(item && typeof item === "object") || live((item as Record<string, unknown>).url),
                ),
              },
            }
          : section,
      ),
    };
  } catch (error) {
    console.error(`[cms] failed to fetch page ${slug}:`, error instanceof Error ? error.message : error);
    return null;
  }
}

async function fetchCmsPage(slug: string): Promise<CmsPage | null> {
  // slug is validated by SLUG_REGEX, so it is safe to append as a path.
  const url = `${cmsBaseUrl()}/pages${slug}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(CMS_TIMEOUT_MS) });
  if (res.status === 404) {
    // "Website not found" is a configuration problem, not a missing page:
    // throw so it is logged and never cached as a legitimate 404.
    const body = (await res.json().catch(() => null)) as { message?: unknown } | null;
    if (body?.message === "Website not found") throw new Error(`${CMS_SITE_DOMAIN} is not registered/active in the ERP`);
    return null;
  }
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  const json = (await res.json()) as { data?: { page?: unknown } };
  const page = parsePage(json?.data?.page);
  if (!page) throw new Error(`${url} returned an invalid page payload`);
  return page;
}

// unstable_cache (not fetch's own cache) so that a 404 is cached too:
// fetch only caches 200s, which would keep serving an unpublished page from
// the stale cache forever. Outages throw instead of returning, so they are
// never cached and a revalidation during an outage keeps the last good copy.
const fetchCmsPageCached =
  process.env.NODE_ENV === "development"
    ? fetchCmsPage
    : unstable_cache(fetchCmsPage, ["cms-page", CMS_SITE_DOMAIN], {
        revalidate: CMS_REVALIDATE_SECONDS,
        tags: [CMS_CACHE_TAG],
      });

/* ---------------------------- draft preview ---------------------------- */
// The ERP page editor frames /erp-preview?token=… to show an unsaved draft.
// The token is the only access control: never log it or put it in a URL
// other than the ERP API request below.

const PREVIEW_TOKEN_REGEX = /^[a-f0-9]{48}$/;

export const isPreviewToken = (token: unknown): token is string =>
  typeof token === "string" && PREVIEW_TOKEN_REGEX.test(token);

/**
 * Fetches the draft behind a preview token, parsed exactly like a published
 * page. Never cached. Returns null when the token is invalid/expired or the
 * ERP is unreachable (the preview route shows an "expired" message).
 */
export async function getCmsPreviewPage(token: string): Promise<CmsPage | null> {
  if (!isPreviewToken(token) || !CMS_API_URL) return null;
  try {
    // token is validated as 48 hex characters, so it is safe as a path segment.
    const res = await fetch(`${cmsBaseUrl()}/preview/${token}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(CMS_TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`[cms] preview request responded ${res.status}`);
      return null;
    }
    const json = (await res.json()) as { data?: { page?: unknown } };
    return parsePage(json?.data?.page);
  } catch (error) {
    // Message only: the URL (which contains the token) is never logged.
    console.error("[cms] preview request failed:", error instanceof Error ? error.name : "error");
    return null;
  }
}

async function fetchCmsPages(): Promise<CmsPageSummary[]> {
  const url = `${cmsBaseUrl()}/pages`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(CMS_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  const json = (await res.json()) as { data?: { pages?: unknown } };
  const pages = json?.data?.pages;
  if (!Array.isArray(pages)) return [];
  return pages.map(obj).map((p) => ({
    title: str(p.title),
    slug: str(p.slug),
    pageType: str(p.pageType),
    publishedAt: str(p.publishedAt),
    updatedAt: str(p.updatedAt),
    noindex: p.noindex === true,
  }));
}

const fetchCmsPagesCached =
  process.env.NODE_ENV === "development"
    ? fetchCmsPages
    : unstable_cache(fetchCmsPages, ["cms-pages", CMS_SITE_DOMAIN], {
        revalidate: CMS_REVALIDATE_SECONDS,
        tags: [CMS_CACHE_TAG],
      });

/** All published ERP pages (for the sitemap). Empty on any error. */
export async function getCmsPages(): Promise<CmsPageSummary[]> {
  if (!CMS_API_URL) return [];
  try {
    return await fetchCmsPagesCached();
  } catch (error) {
    console.error("[cms] failed to list pages:", error instanceof Error ? error.message : error);
    return [];
  }
}

// Words in a page's text content, for the "N min" read time on blog cards.
function wordCount(value: unknown): number {
  if (typeof value === "string") return value.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  if (Array.isArray(value)) return value.reduce((n: number, v) => n + wordCount(v), 0);
  if (value && typeof value === "object") return Object.values(value).reduce((n: number, v) => n + wordCount(v), 0);
  return 0;
}

const BLOG_CARD_FALLBACK_IMAGE = "/assets/journal-group-new.jpg";

/**
 * Published ERP blog pages (pageType "blog") as /blogs listing cards, newest
 * first, without deleted pages. Image: featuredImage, else seo.ogImage. Excerpt:
 * seo.metaDescription. The list has neither, so each page is read through the
 * cached getCmsPage (tag cms-page). Empty on any ERP error.
 */
export async function getCmsBlogCards(): Promise<CmsBlogCard[]> {
  const summaries = (await getCmsPages()).filter((p) => p.pageType === "blog" && isCmsSlug(p.slug));
  const pages = await Promise.all(summaries.map((s) => getCmsPage(s.slug)));
  const cards: CmsBlogCard[] = [];
  summaries.forEach((summary, i) => {
    const page = pages[i];
    if (!page) return; // deleted, unpublished or unreachable
    const date = page.publishedAt || summary.publishedAt || summary.updatedAt;
    cards.push({
      slug: page.slug.replace(/^\//, ""),
      href: page.slug,
      title: page.title || summary.title,
      excerpt: page.seo.metaDescription,
      date,
      readMinutes: Math.max(1, Math.round(wordCount(page.sections.map((s) => s.content)) / 200)),
      coverImage: page.featuredImage || page.seo.ogImage || BLOG_CARD_FALLBACK_IMAGE,
    });
  });
  return cards.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
}

/* ------------------------------ metadata ------------------------------ */

const isHttpUrl = (v: string) => /^https?:\/\//i.test(v);

/** Canonical path from the ERP value, only when it points at this site. */
function canonicalPath(value: string, fallback: string): string {
  if (!value) return fallback;
  if (value.startsWith("/") && !value.startsWith("//")) return isCmsSlug(value) || value === "/" ? value : fallback;
  try {
    const url = new URL(value);
    const site = new URL(getSiteOrigin());
    const host = url.hostname.replace(/^www\./, "");
    return host === site.hostname && (url.protocol === "https:" || url.protocol === "http:") ? url.pathname : fallback;
  } catch {
    return fallback;
  }
}

/** First hero/text copy on the page, trimmed to a meta-description length. */
function fallbackDescription(page: CmsPage): string {
  for (const section of page.sections) {
    const c = section.content;
    const text = [c.description, c.body, c.bodyHtml]
      .map((v) => (typeof v === "string" ? v.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""))
      .find((v) => v.length >= 40);
    if (text) return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}…`;
  }
  return "";
}

/** Next.js metadata built from the page's ERP SEO fields, in the site's SEO format. */
export function buildCmsMetadata(page: CmsPage | null): Metadata {
  if (!page) return { title: "Page Not Found", robots: { index: false, follow: true } };

  const { seo } = page;
  const title = seo.title || page.title;
  // Never inherit the site-wide default description (duplicate across pages):
  // fall back to the page's own opening copy.
  const description = seo.metaDescription || fallbackDescription(page);
  const heroImage = page.sections.find((s) => s.type === "hero")?.content;
  const ogImageSource = [seo.ogImage, page.featuredImage, str(heroImage?.image), str(heroImage?.backgroundImage)].find(
    (v) => isHttpUrl(v) || (v.startsWith("/") && !v.startsWith("//")),
  );
  // Same set of types that render in the article layout (CmsArticle.tsx).
  const isArticle = ["blog", "article", "post", "news"].includes(page.pageType.toLowerCase());
  const noindex = /noindex/i.test(seo.robots);

  const metadata = createPageMetadata({
    title,
    description,
    path: page.slug,
    canonicalPath: canonicalPath(seo.canonicalUrl, page.slug),
    keywords: pageKeywords(page),
    ogImage: ogImageSource,
    ogType: isArticle ? "article" : "website",
    publishedTime: isArticle ? page.publishedAt || undefined : undefined,
    noindex,
  });

  // The ERP title is final: no site brand suffix (createPageMetadata adds one
  // to code-owned pages), no root title template.
  metadata.title = { absolute: title };
  if (!description) delete metadata.description;
  const ogTitle = seo.ogTitle || title;
  const ogDescription = seo.ogDescription || description || undefined;
  metadata.openGraph = { ...metadata.openGraph, title: ogTitle, description: ogDescription };
  metadata.twitter = {
    ...metadata.twitter,
    title: ogTitle,
    description: ogDescription,
    ...(/^@?\w{1,15}$/.test(seo.twitterHandle)
      ? { site: seo.twitterHandle.startsWith("@") ? seo.twitterHandle : `@${seo.twitterHandle}` }
      : {}),
  };
  if (!noindex && /nofollow/i.test(seo.robots)) metadata.robots = { index: true, follow: false };
  return metadata;
}

/* ------------------------- defensive parsing ------------------------- */
// ERP content is untrusted data: only copy known fields of the right type.

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

const SECTION_TYPE_REGEX = /^[A-Za-z][A-Za-z0-9_-]{0,40}$/;

function parseKeywords(raw: unknown): string[] {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : [];
  return [...new Set(list.map(str).filter((k) => k && k.length <= 100))].slice(0, 30);
}

const MAX_SCHEMA_BYTES = 100_000;

/** JSON-LD objects (a single object or an array of them); anything else is dropped. */
function parseSchema(raw: unknown): Record<string, unknown>[] {
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return list
    .filter((s): s is Record<string, unknown> => !!s && typeof s === "object" && !Array.isArray(s))
    .filter((s) => ("@type" in s || "@graph" in s) && JSON.stringify(s).length <= MAX_SCHEMA_BYTES)
    .slice(0, 10);
}

/** Keywords for <meta name="keywords">: ERP keywords, else focus keyword, else the schema's own keywords. */
function pageKeywords(page: CmsPage): string[] | undefined {
  if (page.seo.keywords.length) return page.seo.keywords;
  if (page.seo.focusKeyword) return [page.seo.focusKeyword];
  const nodes = page.seo.schema.flatMap((s) => (Array.isArray(s["@graph"]) ? (s["@graph"] as unknown[]) : [s]));
  for (const node of nodes) {
    const k = parseKeywords(obj(node).keywords);
    if (k.length) return k;
  }
  return undefined;
}

function parsePage(raw: unknown): CmsPage | null {
  const p = obj(raw);
  const slug = str(p.slug);
  if (!slug || !Array.isArray(p.sections)) return null;
  const seo = obj(p.seo);
  const posts = obj(p.context).posts;
  // The ERP resolves the page's template (plus website/page overrides) into
  // `design`; its per-section-type defaults apply under each section's settings.
  // Brand tokens (colors, fonts) are intentionally not applied: Himalaya
  // Villas' own design system styles every ERP page.
  const sectionDefaults = obj(obj(p.design).sectionDefaults);
  return {
    title: str(p.title),
    slug,
    pageType: str(p.pageType),
    featuredImage: str(p.featuredImage),
    publishedAt: str(p.publishedAt),
    sections: p.sections
      .map(obj)
      .filter((s) => SECTION_TYPE_REGEX.test(str(s.type)) && s.hidden !== true)
      .map((s, i) => ({
        id: str(s.id) || `section-${i}`,
        type: str(s.type),
        order: typeof s.order === "number" && Number.isFinite(s.order) ? s.order : i,
        // Rich text written in the ERP may still link to pages deleted in code.
        content: withoutRetiredLinksDeep(obj(s.content)),
        settings: { ...obj(sectionDefaults[str(s.type)]), ...obj(s.settings) },
      }))
      .sort((a, b) => a.order - b.order),
    seo: {
      title: str(seo.title),
      metaDescription: str(seo.metaDescription),
      canonicalUrl: str(seo.canonicalUrl),
      robots: str(seo.robots),
      ogTitle: str(seo.ogTitle),
      ogDescription: str(seo.ogDescription),
      ogImage: str(seo.ogImage),
      focusKeyword: str(seo.focusKeyword),
      keywords: parseKeywords(seo.keywords),
      schema: parseSchema(seo.schema),
      twitterHandle: str(seo.twitterHandle),
    },
    posts: (Array.isArray(posts) ? posts : []).map(obj).map((post) => ({
      title: str(post.title),
      url: str(post.url),
      pageType: str(post.pageType),
      excerpt: str(post.excerpt),
      image: str(post.image),
      publishedAt: str(post.publishedAt),
    })),
  };
}
