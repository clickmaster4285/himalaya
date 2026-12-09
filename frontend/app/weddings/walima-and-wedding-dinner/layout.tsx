import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "Walima and Wedding Dinner | Himalaya Villas and Resort",
  description: "Experience a refined walima and wedding dinner in Bhurban. We provide luxury dining and protocol for a perfect walima and wedding dinner.",
  path: "/weddings/walima-and-wedding-dinner",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/weddings/walima-and-wedding-dinner", baseMetadata);
}
