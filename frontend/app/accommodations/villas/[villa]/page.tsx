// app/accommodations/villas/[villa]/page.tsx — villa stay pages moved from /villas/<slug>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { roomsBySlug } from "@/content/villas/villa-content";
import VillaRoomPage, { villaRoomMetadata } from "@/components/VillaRoomPage";
import { VILLA_PAGE_ROOM_SLUGS } from "@/lib/villa-paths";

export const revalidate = 300;
// No `dynamicParams = false`: with it, the first request after /api/erp-revalidate
// (every ERP publish) answered 404 for a minute instead of re-rendering the page.
// Unknown segments still get a 404 from notFound() below.

const roomFor = (segment: string) => {
  const slug = VILLA_PAGE_ROOM_SLUGS[segment];
  return slug ? roomsBySlug[slug] : undefined;
};

export async function generateStaticParams() {
  return Object.keys(VILLA_PAGE_ROOM_SLUGS).map((villa) => ({ villa }));
}

export async function generateMetadata({ params }: { params: Promise<{ villa: string }> }): Promise<Metadata> {
  const room = roomFor((await params).villa);
  if (!room) return {};
  return villaRoomMetadata(room);
}

export default async function VillaDetail({ params }: { params: Promise<{ villa: string }> }) {
  const room = roomFor((await params).villa);
  if (!room) notFound();
  return <VillaRoomPage room={room} />;
}
