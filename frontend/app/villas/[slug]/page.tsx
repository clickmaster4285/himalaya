// app/villas/[slug]/page.tsx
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
import CmsRoute, { cmsRouteMetadata } from "@/components/cms/CmsRoute";

// Slugs the code does not own fall back to pages created in the ERP CMS
// (rendered on demand). Publishes refresh instantly via /api/erp-revalidate.
export const revalidate = 300;

export async function generateStaticParams() {
  return Object.keys(roomsBySlug).map((slug) => ({ slug }));
}

function villaDocumentTitle(room: Room): string {
  const beds = room.details.find((item) => /^beds?$/i.test(item.label))?.value ?? "private stay";
  const guests = room.details.find((item) => /guest/i.test(item.label))?.value ?? "";
  const sleeps = guests.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const sleepPart = sleeps ? `, sleeps ${sleeps}` : "";
  const shared = Object.values(roomsBySlug).filter((other) => other.name === room.name).length > 1;
  const name = shared ? `${room.name}, ${room.collection}` : room.name;
  return `${name} – ${beds}${sleepPart} | Himalaya Villas and Resort`;
}

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = roomsBySlug[slug];
  if (!room) return { title: "Room not found | Himalaya Villas Bhurban", description: "Villa details." };

  const title = villaDocumentTitle(room);
  const description = room.metaDescription ?? room.description ?? "A villa stay at Himalaya Villas, Bhurban.";

  return createPageMetadata({
    title,
    description,
    path: `/villas/${slug}`,
    appendSiteBrand: false,
    ogImage: room.images[0],
  });
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  if (!roomsBySlug[slug]) return cmsRouteMetadata(`/villas/${slug.toLowerCase()}`);
  return withEditedPageSeo(`/villas/${slug}`, await baseMetadata(props));
}

export default async function RoomDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = roomsBySlug[slug];
  if (!room) return <CmsRoute path={`/villas/${slug.toLowerCase()}`} />;

  const usedInline = getUsedSectionImages(room);

  return (
    <div className="min-h-screen bg-white">
      <Navbar solid />

      {/* Stay details + booking flow (dates, availability, checkout). */}
      <StayBookingPreview
        key={room.slug}
        room={room}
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
            />
            <VillaAmenitiesSection amenities={room.amenities} imageByAmenity={amenityImages} />
            <VirtualExperienceSection />
            <RelatedGuides
              heading="Before you book"
              guides={featuredGuides(["stays", "getting-here", "weather-and-seasons"], slug)}
              hub={{ href: guideHubPath("getting-here"), title: "Getting Here" }}
            />
          </>
        }
      />
      <Footer />
    </div>
  );
}