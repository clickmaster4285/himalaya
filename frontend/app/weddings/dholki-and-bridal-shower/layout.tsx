import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "Dholki and Bridal Shower | Himalaya Villas and Resort",
  description: "Celebrate intimate dholki and bridal shower events. Our dholki and bridal shower setups bring traditional charm and modern elegance.",
  path: "/weddings/dholki-and-bridal-shower",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/weddings/dholki-and-bridal-shower", baseMetadata);
}
