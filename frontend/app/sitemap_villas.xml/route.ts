import { getSiteOrigin } from "@/lib/seo/site-config";
import { getCmsSitemapEntries } from "@/lib/seo/cms-sitemap";
import { withoutDeletedPaths } from "@/lib/erp-deleted-pages-server";
import { getArticleSitemapRouteDefs } from "@/lib/seo/sitemap-routes";
import { getAllVillaSlugsForSitemap } from "@/lib/seo/fetch-villa-slugs";
import { villaPath } from "@/lib/villa-paths";

const DEFAULT_LASTMOD = "2026-12-09";

export const revalidate = 300;

export async function GET() {
  const origin = getSiteOrigin();
  // ERP Page Delete Requests: deleted paths leave the sitemap.
  const villaSlugs = await withoutDeletedPaths(await getAllVillaSlugsForSitemap(), (slug) => villaPath(slug));
  const articleDefs = await withoutDeletedPaths(getArticleSitemapRouteDefs("villas"), (def) => def.path);

  // Villa pages created in the ERP (/villas/… or pageType "villa"). Moved stays' old
  // /villas/<slug> URLs stay listed here so an ERP page there is not added: they 301.
  const cmsEntries = await getCmsSitemapEntries("villas", [
    ...villaSlugs.map((slug) => `/villas/${slug.toLowerCase()}`),
    ...villaSlugs.map((slug) => villaPath(slug)),
    ...articleDefs.map((def) => def.path),
  ]);

  const entries = [
    ...villaSlugs.map((slug) => `  <url>
    <loc>${origin}${villaPath(slug)}</loc>
    <lastmod>${DEFAULT_LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`),
    ...articleDefs.map((def) => {
      const lastmod = def.lastModified ? def.lastModified.toISOString().split("T")[0] : DEFAULT_LASTMOD;
      return `  <url>
    <loc>${origin}${def.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${def.changeFrequency}</changefreq>
    <priority>${def.priority}</priority>
  </url>`;
    }),
    ...cmsEntries.map(
      (page) => `  <url>
    <loc>${origin}${page.path}</loc>
    <lastmod>${page.lastmod ?? DEFAULT_LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>`,
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
