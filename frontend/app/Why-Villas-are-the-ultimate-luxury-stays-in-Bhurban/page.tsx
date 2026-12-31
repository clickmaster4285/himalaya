import { permanentRedirect } from "next/navigation";

export default function LegacyWhyVillasRedirectPage() {
  permanentRedirect("/accommodations/villas");
}

