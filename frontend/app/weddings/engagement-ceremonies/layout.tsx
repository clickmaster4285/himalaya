import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "Engagement Ceremonies | Himalaya Villas and Resort",
  description: "Plan beautiful engagement ceremonies with stunning floral stages. Our engagement ceremonies offer memorable ring exchanges in a private mountain setting.",
  path: "/weddings/engagement-ceremonies",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/weddings/engagement-ceremonies", baseMetadata);
}
