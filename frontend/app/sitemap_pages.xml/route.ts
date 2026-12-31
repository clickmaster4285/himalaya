import { isExcludedFromSitemap } from "@/lib/seo/sitemap-filter";
import { GUIDE_TOPICS, guideHubPath } from "@/lib/guides";
import { getCmsSitemapEntries } from "@/lib/seo/cms-sitemap";
import { withoutDeletedPaths } from "@/lib/erp-deleted-pages-server";
import { EVENT_SLUGS } from "@/lib/seo/event-slugs";
import { urlsetResponse } from "@/lib/seo/sitemap-xml";
import { getStayCollectionPaths, getStayProductPaths } from "@/lib/seo/stay-sitemap";
import fs from "fs";
import path from "path";

export const revalidate = 300;

// Sections the folder scan skips: not indexable, or listed another way
// (blog posts are in sitemap_posts.xml, stays in sitemap_products.xml).
const EXCLUDED_PATHS = new Set([
  "/villas",
  "/book",
  "/blogs",
  "/api",
  "/admin",
  "/manager",
  "/user",
  "/login",
  "/signup",
  "/dashboard",
  "/erp-preview", // ERP draft preview (noindex)
]);

// The homepage and the blog index: the folder scan skips the app root and /blogs.
const HUB_PAGES = ["/", "/blogs"];

// File patterns to ignore
const IGNORED_FILES = new Set([
  "layout.tsx",
  "layout.jsx",
  "layout.ts",
  "layout.js",
  "loading.tsx",
  "loading.jsx",
  "error.tsx",
  "error.jsx",
  "head.tsx",
  "head.jsx",
  "not-found.tsx",
  "not-found.jsx",
  "globals.css",
  "route.ts",
  "route.js",
  "robots.ts",
  "robots.js",
  "favicon.ico",
]);

// Dynamic route patterns to ignore (catch-all routes)
function isDynamicRoute(segment: string): boolean {
  return segment.startsWith("[") && segment.endsWith("]");
}

function getAllPages(
  dir: string, 
  basePath: string = "",
  excludedPaths: Set<string>
): string[] {
  const pages: string[] = [];
  
  if (!fs.existsSync(dir)) {
    return pages;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  // Check if current directory has a page file
  const hasPageFile = entries.some(
    (e) => 
      e.isFile() && 
      (e.name === "page.tsx" || e.name === "page.jsx" || e.name === "page.js" || e.name === "page.ts")
  );

  // If this directory has a page file and is not the root
  if (hasPageFile && basePath !== "") {
    // Check if this path should be excluded
    const pathSegments = basePath.split("/").filter(Boolean);
    const firstSegment = pathSegments[0] || "";
    
    // Skip if first segment is in excluded paths or starts with (dashboard)
    if (!excludedPaths.has("/" + firstSegment) && !firstSegment.startsWith("(")) {
      // Check if any segment is dynamic
      const hasDynamicSegment = pathSegments.some(seg => isDynamicRoute(seg));
      
      // If it's the root [slug] route, we'll handle it separately with generateStaticParams
      // Don't add the [slug] route itself, it will be handled by the dynamic slugs below
      if (!hasDynamicSegment) {
        pages.push(basePath);
      }
    }
  }

  // Special handling for [slug] route at root - get all article slugs dynamically
  const slugDir = path.join(dir, "[slug]");
  if (fs.existsSync(slugDir) && fs.existsSync(path.join(slugDir, "page.tsx"))) {
    try {
      // Import the articles data to get all slugs
      const { allSlugs } = require("@/content/allArticles");
      if (allSlugs && Array.isArray(allSlugs)) {
        for (const slug of allSlugs) {
          // Skip if this slug is in excluded paths or starts with (dashboard)
          const firstSegment = slug.split("/")[0];
          if (!excludedPaths.has("/" + firstSegment) && !firstSegment.startsWith("(")) {
            pages.push("/" + slug);
          }
        }
      }
    } catch (error) {
      console.error("Error loading article slugs:", error);
    }
  }

  // Recursively process subdirectories
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    if (entry.name === "api") continue;
    
    // Skip if this directory is in excluded paths or starts with (dashboard)
    const firstSegment = entry.name;
    if (excludedPaths.has("/" + firstSegment) || firstSegment.startsWith("(")) continue;

    const newPath = basePath === "" ? "/" + entry.name : basePath + "/" + entry.name;
    
    // Skip dynamic routes (except [slug] which we handle above)
    if (isDynamicRoute(entry.name) && entry.name !== "[slug]") continue;

    const subPages = getAllPages(
      path.join(dir, entry.name),
      newPath,
      excludedPaths
    );
    pages.push(...subPages);
  }

  return pages;
}

export async function GET() {
  // Every page file in the app directory, plus the article slugs.
  const appDir = path.join(process.cwd(), "app");
  const allPages = getAllPages(appDir, "", EXCLUDED_PATHS);
  const guideHubs = GUIDE_TOPICS.map((topic) => guideHubPath(topic.id));
  const eventPages = EVENT_SLUGS.map((slug) => `/events/${slug}`);

  // Stay category and detail pages are in sitemap_collections.xml and sitemap_products.xml.
  const listedElsewhere = new Set([...(await getStayCollectionPaths()), ...(await getStayProductPaths())]);

  // Published ERP pages (lib/seo/cms-sitemap.ts) that are not blog posts or stays:
  // general, event and booking pages. Empty when the ERP is unreachable, so the
  // sitemap never breaks. Paths the code already owns are skipped.
  const codeOwned = [...allPages, ...guideHubs, ...eventPages];
  const cmsPages = [
    ...(await getCmsSitemapEntries("pages", codeOwned)).filter(
      (page) => !EXCLUDED_PATHS.has(`/${page.path.split("/")[1]}`),
    ),
    ...(await getCmsSitemapEntries("events", codeOwned)),
    ...(await getCmsSitemapEntries("book", codeOwned)),
  ];
  // ERP pages carry their own last-change date.
  const cmsLastmod = new Map(cmsPages.map((page) => [page.path, page.lastmod]));

  // ERP Page Delete Requests: deleted paths (code-owned or ERP) leave the sitemap.
  const paths = (
    await withoutDeletedPaths(
      [...new Set([...HUB_PAGES, ...codeOwned, ...cmsPages.map((page) => page.path)])],
      (pagePath) => pagePath,
    )
  )
    .filter((pagePath) => !listedElsewhere.has(pagePath) && !isExcludedFromSitemap(pagePath))
    .sort();

  return urlsetResponse(paths.map((pagePath) => ({ path: pagePath, lastmod: cmsLastmod.get(pagePath) })));
}
