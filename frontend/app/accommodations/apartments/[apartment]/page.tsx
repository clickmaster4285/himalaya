// app/accommodations/apartments/[apartment]/page.tsx — apartment stay pages moved from /villas/<slug>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { roomsBySlug } from "@/content/villas/villa-content";
import VillaRoomPage, { villaRoomMetadata } from "@/components/VillaRoomPage";
import { APARTMENT_PAGE_ROOM_SLUGS } from "@/lib/villa-paths";

export const revalidate = 300;
// No `dynamicParams = false`: with it, the first request after /api/erp-revalidate
// (every ERP publish) answered 404 for a minute instead of re-rendering the page.
// Unknown segments still get a 404 from notFound() below.

const roomFor = (apartment: string) => {
  const slug = APARTMENT_PAGE_ROOM_SLUGS[apartment];
  return slug ? roomsBySlug[slug] : undefined;
};

export async function generateStaticParams() {
  return Object.keys(APARTMENT_PAGE_ROOM_SLUGS).map((apartment) => ({ apartment }));
}

export async function generateMetadata({ params }: { params: Promise<{ apartment: string }> }): Promise<Metadata> {
  const room = roomFor((await params).apartment);
  if (!room) return {};
  return villaRoomMetadata(room);
}

export default async function ApartmentDetail({ params }: { params: Promise<{ apartment: string }> }) {
  const room = roomFor((await params).apartment);
  if (!room) notFound();
  return <VillaRoomPage room={room} />;
}
