// app/accommodations/rooms/[room]/page.tsx — room stay pages moved from /villas/<slug>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { roomsBySlug } from "@/content/villas/villa-content";
import VillaRoomPage, { villaRoomMetadata } from "@/components/VillaRoomPage";
import { ROOM_PAGE_ROOM_SLUGS } from "@/lib/villa-paths";

export const revalidate = 300;
export const dynamicParams = false;

const roomFor = (segment: string) => {
  const slug = ROOM_PAGE_ROOM_SLUGS[segment];
  return slug ? roomsBySlug[slug] : undefined;
};

export async function generateStaticParams() {
  return Object.keys(ROOM_PAGE_ROOM_SLUGS).map((room) => ({ room }));
}

export async function generateMetadata({ params }: { params: Promise<{ room: string }> }): Promise<Metadata> {
  const room = roomFor((await params).room);
  if (!room) return {};
  return villaRoomMetadata(room);
}

export default async function RoomDetail({ params }: { params: Promise<{ room: string }> }) {
  const room = roomFor((await params).room);
  if (!room) notFound();
  return <VillaRoomPage room={room} />;
}
