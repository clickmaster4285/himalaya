// Legacy address from before the sitemap was split into pages, collections,
// products and posts. It redirects permanently, so a crawler or Search Console
// entry that still uses it lands on the sitemap that now lists these URLs.
import { legacySitemapRedirect } from "@/lib/seo/sitemap-xml";

export function GET() {
  return legacySitemapRedirect("/sitemap_villas.xml");
}
