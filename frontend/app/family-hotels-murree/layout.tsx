import type { Metadata } from "next";
import { withEditedPageSeo } from "@/lib/erp-edits";

const baseMetadata: Metadata = {
  title: "Family Hotels Murree | Kid-Friendly Hotels | Himalaya Villas Bhurban",
  description: "Family hotels in Murree with kid-friendly amenities, family suites, and children's activities at Himalaya Villas Bhurban. Safe environment, spacious rooms, family dining. Book your family vacation today!",
  keywords: "family hotels Murree, kid-friendly hotels Bhurban, family accommodation Murree Hills, children's activities Murree, family suites Himalaya Villas, safe family hotels Pakistan, family vacation Bhurban",
  openGraph: {
    title: "Family Hotels Murree - Kid-Friendly Hotels at Himalaya Villas",
    description: "Family-friendly hotels in Murree with kids' activities, family suites, and safe environment. Perfect family vacation at Himalaya Villas Bhurban.",
    type: "website",
    url: "https://himalayavillas.com/family-villa-bhurban-murree",
  },
  alternates: {
    canonical: "https://himalayavillas.com/family-villa-bhurban-murree",
  },
};

export default function FamilyHotelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/family-hotels-murree", baseMetadata);
}
