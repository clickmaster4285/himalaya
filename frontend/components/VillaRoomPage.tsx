// Stay detail page, shared by app/villas/[slug] and app/accommodations/{rooms,suites,apartments}.
import type { Metadata } from "next";
import { amenityImages, roomsBySlug } from "@/content/villas/villa-content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StayBookingPreview from "@/components/book-page/StayBookingPreview";
import VirtualExperienceSection from "@/components/VirtualExperienceSection";
import VillaRoomSeoContent, { getUsedSectionImages } from "@/components/VillaRoomSeoContent";
import VillaImageGallery from "@/components/VillaImageGallery";
import VillaAmenitiesSection from "@/components/VillaAmenitiesSection";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { RelatedGuides } from "@/components/seo/RelatedGuides";
import { featuredGuides, guideHubPath } from "@/lib/guides";
import type { Room } from "@/content/villas/villa-content";
import { withEditedPageSeo } from "@/lib/erp-edits";
import { getStayImageOverrides } from "@/lib/stay-page-erp-images";
import { villaPath } from "@/lib/villa-paths";

function villaDocumentTitle(room: Room): string {
  const beds = room.details.find((item) => /^beds?$/i.test(item.label))?.value ?? "private stay";
  const guests = room.details.find((item) => /guest/i.test(item.label))?.value ?? "";
  const sleeps = guests.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const sleepPart = sleeps ? `, sleeps ${sleeps}` : "";
  const shared = Object.values(roomsBySlug).filter((other) => other.name === room.name).length > 1;
  const name = shared ? `${room.name}, ${room.collection}` : room.name;
  return `${name} – ${beds}${sleepPart} | Himalaya Villas and Resort`;
}

/** Metadata for the room's page, at its public URL, with any ERP Page Editing SEO overlaid. */
export async function villaRoomMetadata(room: Room): Promise<Metadata> {
  const path = villaPath(room.slug);
  const description = room.metaDescription ?? room.description ?? "A villa stay at Himalaya Villas, Bhurban.";
  return withEditedPageSeo(
    path,
    createPageMetadata({
      title: villaDocumentTitle(room),
      description,
      path,
      appendSiteBrand: false,
      ogImage: room.images[0],
    }),
  );
}

export default async function VillaRoomPage({ room }: { room: Room }) {
  const usedInline = getUsedSectionImages(room);
  // Alt texts and image files edited in the ERP, so the HTML already has them.
  const erpImages = await getStayImageOverrides(villaPath(room.slug), room.images.length);

  return (
    <div className="min-h-screen bg-white">
      <Navbar solid />

      {/* Stay details + booking flow (dates, availability, checkout). */}
      <StayBookingPreview
        key={room.slug}
        room={room}
        erpMainImage={erpImages?.main}
        erpThumbnails={erpImages?.thumbnails}
        extraContent={
          <>
            {/* Room SEO sections + FAQs (with FAQ schema) */}
            <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
              <div className="prose prose-lg max-w-none">
                <VillaRoomSeoContent room={room} />
              </div>
            </section>

            <VillaImageGallery
              images={room.images}
              roomName={room.name}
              exclude={usedInline}
              heading="More Views"
              erpImages={erpImages?.gallery}
            />
            <VillaAmenitiesSection amenities={room.amenities} imageByAmenity={amenityImages} />
            <VirtualExperienceSection />
            <RelatedGuides
              heading="Before you book"
              guides={featuredGuides(["stays", "getting-here", "weather-and-seasons"], room.slug)}
              hub={{ href: guideHubPath("getting-here"), title: "Getting Here" }}
            />
          </>
        }
      />
      <Footer />
    </div>
  );
}
