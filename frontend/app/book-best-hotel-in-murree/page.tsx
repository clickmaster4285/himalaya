import { permanentRedirect } from "next/navigation";

export default function LegacyBookBestHotelRedirectPage() {
  permanentRedirect("/accommodations");
}