import { MessageCircle, Phone, FileText } from "lucide-react";
import { SITE_CONTACT, telHref } from "@/lib/site-contact";

/**
 * Fixed bottom action bar for phones on event landing pages. Call and WhatsApp clicks are
 * picked up by ConversionTracking's document listener (call_click / whatsapp_click).
 * Pages that render it should add bottom padding on mobile (pb-16 lg:pb-0) so the footer stays visible.
 */
export default function EventMobileCtaBar({ eventLabel, formAnchor = "#quote" }: { eventLabel: string; formAnchor?: string }) {
  const whatsappHref = `${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    `Hi, I'm interested in booking a ${eventLabel} at Himalaya Villas. Could you share availability and a quote?`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_rgba(0,0,0,0.12)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-3">
        <a href={telHref()} className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold text-neutral-800">
          <Phone className="h-5 w-5" />
          Call
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold text-[#1a9e4b]"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
        <a
          href={formAnchor}
          className="flex flex-col items-center justify-center gap-0.5 bg-[#c9a55b] py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#1b1407]"
        >
          <FileText className="h-5 w-5" />
          Get Quote
        </a>
      </div>
    </div>
  );
}
