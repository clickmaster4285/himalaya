"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, telHref } from "@/lib/site-contact";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";

type Props = {
  /** Unit named in the prefilled WhatsApp message ("I want to book …"). */
  unitName?: string;
  /** "card" sits next to a unit's Book Now; "hero" sits on a dark hero image. */
  variant?: "card" | "hero";
};

/**
 * "Call" button that opens a small menu: call the number, or message on WhatsApp.
 * Both options are plain links, so ConversionTracking still records call_click / whatsapp_click.
 */
export default function CallOrWhatsApp({ unitName, variant = "card" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const buttonClass =
    variant === "hero"
      ? "inline-block px-8 py-3 border border-white/70 text-white text-sm font-semibold rounded-lg hover:bg-white/10 transition-colors"
      : "inline-block px-5 py-2.5 border border-[#c9a55b] text-[#8b6914] text-xs font-semibold rounded-lg hover:bg-[#c9a55b]/10 transition-colors";

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        className={buttonClass}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Call {SITE_CONTACT.phoneDisplay}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 bottom-full z-30 mb-2 w-60 overflow-hidden rounded-xl border border-[#eadfcd] bg-white text-left shadow-xl"
        >
          <a
            role="menuitem"
            href={telHref()}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-800 hover:bg-[#faf7f1]"
          >
            <Phone className="h-4 w-4 text-[#8b6914]" aria-hidden />
            Call {SITE_CONTACT.phoneDisplay}
          </a>
          <a
            role="menuitem"
            href={buildWhatsAppBookingUrl(unitName)}
            target="_blank"
            rel="noopener noreferrer"
            data-unit={unitName}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 border-t border-[#f0e8da] px-4 py-3 text-sm font-medium text-neutral-800 hover:bg-[#faf7f1]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden />
            Contact on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
