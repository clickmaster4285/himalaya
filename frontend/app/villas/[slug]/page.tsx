// app/villas/[slug]/page.tsx
import type { Metadata } from "next";
import { roomsBySlug } from "@/content/villas/villa-content";
import VillaRoomPage, { villaRoomMetadata } from "@/components/VillaRoomPage";
import CmsRoute, { cmsRouteMetadata } from "@/components/cms/CmsRoute";
import { VILLA_PATH_OVERRIDES } from "@/lib/villa-paths";

// Slugs the code does not own fall back to pages created in the ERP CMS
// (rendered on demand). Publishes refresh instantly via /api/erp-revalidate.
export const revalidate = 300;

// Moved stays (VILLA_PATH_OVERRIDES) 301 to their new URL in next.config.ts.
const ownRoom = (slug: string) => (VILLA_PATH_OVERRIDES[slug] ? undefined : roomsBySlug[slug]);

export async function generateStaticParams() {
  return Object.keys(roomsBySlug)
    .filter((slug) => ownRoom(slug))
    .map((slug) => ({ slug }));
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const room = ownRoom(slug);
  if (!room) return cmsRouteMetadata(`/villas/${slug.toLowerCase()}`);
  return villaRoomMetadata(room);
}

export default async function RoomDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = ownRoom(slug);
  if (!room) return <CmsRoute path={`/villas/${slug.toLowerCase()}`} />;
  return <VillaRoomPage room={room} />;
}
