// Stay category pages (/accommodations/villas, /rooms, /suites, /apartments).
import { withoutDeletedPaths } from "@/lib/erp-deleted-pages-server";
import { isExcludedFromSitemap } from "@/lib/seo/sitemap-filter";
import { urlsetResponse } from "@/lib/seo/sitemap-xml";
import { getStayCollectionPaths } from "@/lib/seo/stay-sitemap";

export const revalidate = 300;

export async function GET() {
  // ERP Page Delete Requests: deleted paths leave the sitemap.
  const paths = await withoutDeletedPaths(await getStayCollectionPaths(), (path) => path);
  return urlsetResponse(paths.filter((path) => !isExcludedFromSitemap(path)).map((path) => ({ path })));
}
