import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "Barat Celebrations | Himalaya Villas and Resort",
  description: "Host grand barat celebrations in the hills. We manage premium barat celebrations with stunning stage decor and VIP hospitality flows.",
  path: "/weddings/barat-celebrations",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/weddings/barat-celebrations", baseMetadata);
}
