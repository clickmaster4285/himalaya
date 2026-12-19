import { routeMetadata } from "@/lib/seo/route-titles";
import type { Metadata } from "next";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = routeMetadata("/book-your-stay");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/book-your-stay", baseMetadata);
}
