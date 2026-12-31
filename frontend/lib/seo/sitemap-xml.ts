// lib/seo/sitemap-xml.ts
// Shared output for the sitemap routes. The index (/sitemap_index.xml) lists
// SITEMAP_FILES; each one is built at request time from the site's own data
// (app routes, stay catalog, blog posts, ERP pages), never from a fixed URL list.
import { NextResponse } from "next/server";
import { getSiteOrigin } from "@/lib/seo/site-config";

/** Child sitemaps, in the order the index lists them. */
export const SITEMAP_FILES = [
  "/sitemap_pages.xml",
  "/sitemap_collections.xml",
  "/sitemap_products.xml",
  "/sitemap_posts.xml",
] as const;

/** Sitemap addresses used before the pages/collections/products/posts split → where each 308s. */
export const LEGACY_SITEMAP_REDIRECTS: Record<string, (typeof SITEMAP_FILES)[number]> = {
  "/sitemap_villas.xml": "/sitemap_products.xml",
  "/sitemap_blogs.xml": "/sitemap_posts.xml",
  "/sitemap_blog.xml": "/sitemap_posts.xml",
  "/sitemap_events.xml": "/sitemap_pages.xml",
  "/sitemap_book.xml": "/sitemap_pages.xml",
};

/** `lastmod` (YYYY-MM-DD) is written only when the page has a real change date. */
export type SitemapUrl = { path: string; lastmod?: string };

const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
};

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function xmlResponse(body: string): Response {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, { headers: XML_HEADERS });
}

/** A <urlset> of site-relative paths; a path listed twice is written once. */
export function urlsetResponse(urls: SitemapUrl[]): Response {
  const origin = getSiteOrigin();
  const seen = new Set<string>();
  const entries = urls.flatMap(({ path, lastmod }) => {
    if (seen.has(path)) return [];
    seen.add(path);
    const loc = `<loc>${escapeXml(`${origin}${path === "/" ? "/" : path}`)}</loc>`;
    return [`<url>\n${loc}${lastmod ? `\n<lastmod>${lastmod}</lastmod>` : ""}\n</url>`];
  });
  return xmlResponse(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`,
  );
}

export function sitemapIndexResponse(): Response {
  const origin = getSiteOrigin();
  const entries = SITEMAP_FILES.map((file) => `<sitemap>\n<loc>${origin}${file}</loc>\n</sitemap>`);
  return xmlResponse(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`,
  );
}

/** Permanent redirect from a pre-split sitemap address to the sitemap that now lists its URLs. */
export function legacySitemapRedirect(oldPath: keyof typeof LEGACY_SITEMAP_REDIRECTS): Response {
  return NextResponse.redirect(`${getSiteOrigin()}${LEGACY_SITEMAP_REDIRECTS[oldPath]}`, 308);
}
