import { sitemapIndexResponse } from "@/lib/seo/sitemap-xml";

export const revalidate = 300; // 5 minutes

export function GET() {
  return sitemapIndexResponse();
}
