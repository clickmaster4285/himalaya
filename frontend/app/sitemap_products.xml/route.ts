// Stay detail pages: every villa, room, suite and apartment in the catalog,
// plus villa pages created in the ERP (/villas/… or pageType "villa").
import { VILLA_CATALOG_SLUGS } from "@/lib/villa-catalog";
import { getCmsSitemapEntries } from "@/lib/seo/cms-sitemap";
import { withoutDeletedPaths } from "@/lib/erp-deleted-pages-server";
import { urlsetResponse } from "@/lib/seo/sitemap-xml";
import { getStayCollectionPaths, getStayProductPaths } from "@/lib/seo/stay-sitemap";

export const revalidate = 300;

export async function GET() {
  // ERP Page Delete Requests: deleted paths leave the sitemap.
  const products = await withoutDeletedPaths(await getStayProductPaths(), (path) => path);
  // Moved stays' old /villas/<slug> URLs 301, and category pages are in
  // sitemap_collections.xml: an ERP page at either is not added here.
  const cmsEntries = await getCmsSitemapEntries("villas", [
    ...VILLA_CATALOG_SLUGS.map((slug) => `/villas/${slug.toLowerCase()}`),
    ...(await getStayCollectionPaths()),
    ...products,
  ]);
  return urlsetResponse([...products.map((path) => ({ path })), ...cmsEntries]);
}
