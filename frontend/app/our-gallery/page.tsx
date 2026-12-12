import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";
import GalleryClient from "./GalleryClient";
import { GALLERY_HERO } from "./gallery-data";

const baseMetadata: Metadata = createPageMetadata({
  title: "Our Gallery — Himalaya Villas and Resort, Bhurban Murree",
  description:
    "Photos and videos of Himalaya Villas and Resort in Bhurban, Murree: luxury villas, Rakaposhi Villa, apartments, corporate retreats, mountain views and destination weddings.",
  path: "/our-gallery",
  keywords: [
    "Himalaya Villas gallery",
    "Bhurban resort photos",
    "Murree villa pictures",
    "wedding venue Murree photos",
  ],
  ogImage: GALLERY_HERO,
});

export default function GalleryPage() {
  return <GalleryClient />;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/our-gallery", baseMetadata);
}
