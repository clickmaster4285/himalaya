import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = createPageMetadata({
  title: "Mehndi Celebrations | Himalaya Villas and Resort",
  description: "Experience vibrant mehndi celebrations at Himalaya Villas. Our curated mehndi celebrations offer high-energy dhol, custom stages, and full family coordination.",
  path: "/weddings/mehndi-celebrations",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/weddings/mehndi-celebrations", baseMetadata);
}
