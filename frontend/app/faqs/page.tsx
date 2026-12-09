// app/faq/page.tsx
import { createPageMetadata } from "@/lib/seo/build-metadata";
import type { Metadata } from "next";
import FaqsClient from "./FaqsClient";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "FAQ — Himalaya Villas and Resort, Bhurban Murree",
  description: "Answers abouts reservations, villas, dining, private events and getting to Himalaya Villas and Resort in Bhurban, Murree.",
  path: "/faqs",
  keywords: [
    "Murree luxury accommodation",
    "private villa resort Pakistan",
    "Bhurban booking information",
    "Himalaya resort amenities",
  ],
  ogImage: "/assets/faq-hero.jpg",
});

export default function FaqPage() {
  return <FaqsClient />;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/faqs", baseMetadata);
}
