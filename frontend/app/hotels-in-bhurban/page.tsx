import type { Metadata } from "next";
import HotelsInBhurbanClient from "./HotelsInBhurbanClient";
import { withEditedPageSeo } from "@/lib/erp-edits";

const PAGE_TITLE =
  "Hotels in Bhurban: A Private Villa Estate in Murree | Himalaya Villas and Resort";

const PAGE_DESCRIPTION =
  "Looking for hotels in Bhurban? Himalaya Villas and Resort is one of the best hotel in Bhurban murree, only private luxury estate — panoramic Himalayan views, dedicated concierge, complete privacy. Book direct via WhatsApp.";

const baseMetadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords:
    "Hotels in Bhurban, luxury hotel Bhurban Murree, Himalaya Villas and Resort, private villa Bhurban",
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    url: "https://himalayavillas.com/hotels-in-bhurban",
  },
  alternates: {
    canonical: "https://himalayavillas.com/hotels-in-bhurban",
  },
};

export default function HotelsInBhurbanPage() {
  return <HotelsInBhurbanClient />;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/hotels-in-bhurban", baseMetadata);
}
