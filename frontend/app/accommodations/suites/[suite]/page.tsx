// app/accommodations/suites/[suite]/page.tsx — suite stay pages moved from /villas/<slug>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { roomsBySlug } from "@/content/villas/villa-content";
import VillaRoomPage, { villaRoomMetadata } from "@/components/VillaRoomPage";
import { SUITE_PAGE_ROOM_SLUGS } from "@/lib/villa-paths";

export const revalidate = 300;
// No `dynamicParams = false`: with it, the first request after /api/erp-revalidate
// (every ERP publish) answered 404 for a minute instead of re-rendering the page.
// Unknown segments still get a 404 from notFound() below.

const roomFor = (suite: string) => {
  const slug = SUITE_PAGE_ROOM_SLUGS[suite];
  return slug ? roomsBySlug[slug] : undefined;
};

export async function generateStaticParams() {
  return Object.keys(SUITE_PAGE_ROOM_SLUGS).map((suite) => ({ suite }));
}

export async function generateMetadata({ params }: { params: Promise<{ suite: string }> }): Promise<Metadata> {
  const room = roomFor((await params).suite);
  if (!room) return {};
  return villaRoomMetadata(room);
}

export default async function SuiteDetail({ params }: { params: Promise<{ suite: string }> }) {
  const room = roomFor((await params).suite);
  if (!room) notFound();
  return <VillaRoomPage room={room} />;
}
