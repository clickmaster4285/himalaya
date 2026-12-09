import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogsPageClient from "@/components/blogs/BlogsPageClient";
import { CATALOG_VILLAS } from "@/lib/villa-catalog";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { getDeletedPathsForRender } from "@/lib/erp-deleted-pages-server";
import { getCmsBlogCards } from "@/lib/cms";
import { withEditedPageSeo } from "@/lib/erp-edits";

// HIM-TECH-0010: cacheable HTML, regenerated every five minutes.
export const revalidate = 300;

const baseMetadata: Metadata = createPageMetadata({
  title: "Journal — villa stories & Bhurban guides",
  description:
    "Guides and stories from Himalaya Villas and Resort: Bhurban travel, luxury villa life, Murree hills, family stays, and estate notes for discerning guests.",
  path: "/blogs",
  keywords: ["Himalaya Villas and Resort blog", "Bhurban Murree guide", "luxury villa Pakistan", "mountain journal"],
  ogImage: "/assets/journal-group-new.jpg",
});

export default async function BlogsPage() {
  const villas = CATALOG_VILLAS;
  // ERP Page Delete Requests: deleted posts leave the journal listing.
  // Blog pages published in the ERP are listed with the site's own posts.
  const [deleted, erpPosts] = await Promise.all([getDeletedPathsForRender(), getCmsBlogCards()]);
  const deletedPaths = [...deleted];

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <Navbar />
      <BlogsPageClient villas={villas} deletedPaths={deletedPaths} erpPosts={erpPosts} />
      <Footer />
    </div>
  );
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/blogs", baseMetadata);
}
