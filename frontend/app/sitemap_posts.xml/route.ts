// Blog posts (/blogs/<slug>), each with the date it was last changed:
// code-owned posts, plus posts created in the ERP (/blogs/… or pageType "blog").
import { getCmsSitemapEntries } from "@/lib/seo/cms-sitemap";
import { withoutDeletedPaths } from "@/lib/erp-deleted-pages-server";
import { getBlogSitemapRouteDefs } from "@/lib/seo/sitemap-routes";
import { urlsetResponse } from "@/lib/seo/sitemap-xml";

export const revalidate = 300;

function isoDay(date?: Date): string | undefined {
  return date && !Number.isNaN(date.getTime()) ? date.toISOString().split("T")[0] : undefined;
}

export async function GET() {
  // ERP Page Delete Requests: deleted paths leave the sitemap.
  const defs = await withoutDeletedPaths(getBlogSitemapRouteDefs(), (def) => def.path);
  const cmsEntries = await getCmsSitemapEntries("blogs", defs.map((def) => def.path));
  return urlsetResponse([
    ...defs.map((def) => ({ path: def.path, lastmod: isoDay(def.lastModified) })),
    ...cmsEntries,
  ]);
}
