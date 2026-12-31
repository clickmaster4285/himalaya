// lib/seo/stay-sitemap.ts
// Stay URLs for the sitemaps, read from the public catalog (lib/villa-catalog.ts):
//   products    = one detail page per stay           → sitemap_products.xml
//   collections = the category page each one is under → sitemap_collections.xml
// A stay or category added to the catalog shows up in both without a sitemap change.
import { getAllVillaSlugsForSitemap } from "@/lib/seo/fetch-villa-slugs";
import {
  APARTMENT_PAGES_BASE,
  ROOM_PAGES_BASE,
  SUITE_PAGES_BASE,
  VILLA_PAGES_BASE,
  villaPath,
} from "@/lib/villa-paths";

/** Category pages, in the order the sitemaps list them. */
const COLLECTION_ORDER = [VILLA_PAGES_BASE, ROOM_PAGES_BASE, SUITE_PAGES_BASE, APARTMENT_PAGES_BASE];

function collectionOf(productPath: string): string {
  return productPath.slice(0, productPath.lastIndexOf("/"));
}

function rank(collection: string): number {
  const i = COLLECTION_ORDER.indexOf(collection);
  return i === -1 ? COLLECTION_ORDER.length : i;
}

/** Detail page of every stay in the catalog, grouped by category. */
export async function getStayProductPaths(): Promise<string[]> {
  const paths = (await getAllVillaSlugsForSitemap()).map((slug) => villaPath(slug));
  return paths
    .map((path, i) => ({ path, i }))
    .sort((a, b) => rank(collectionOf(a.path)) - rank(collectionOf(b.path)) || a.i - b.i)
    .map(({ path }) => path);
}

/** Category pages that have at least one stay. */
export async function getStayCollectionPaths(): Promise<string[]> {
  const collections = new Set((await getStayProductPaths()).map(collectionOf));
  return [...collections].sort((a, b) => rank(a) - rank(b));
}
