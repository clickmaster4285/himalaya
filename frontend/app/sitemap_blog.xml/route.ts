// app/sitemap_blog.xml/route.ts
// Legacy address. It used to serve a copy of /sitemap_blogs.xml (not in the
// sitemap index), which put every blog page in two sitemaps. It now redirects
// permanently, so any crawler or Search Console entry that still uses it
// lands on the one blog sitemap.
import { NextResponse } from "next/server";
import { getSiteOrigin } from "@/lib/seo/site-config";

export function GET() {
  return NextResponse.redirect(`${getSiteOrigin()}/sitemap_blogs.xml`, 308);
}
