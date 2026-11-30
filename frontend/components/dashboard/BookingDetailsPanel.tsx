"use client";

import {
  BedDouble,
  CalendarRange,
  Clock,
  CreditCard,
  FileCheck2,
  IdCard,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Receipt,
  StickyNote,
  User,
  Users,
} from "lucide-react";
import type { DashboardBooking } from "@/components/dashboard/use-dashboard-bookings";

function fmtDate(iso: string | null | undefined, withYear = true) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

function nightsBetween(a: string, b: string | null | undefined) {
  if (!b) return null;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
  return n > 0 ? n : null;
}

function humanize(s: string) {
  return s
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Expanded booking detail: grouped stay / guest / payment info plus notes. */
export default function BookingDetailsPanel({ booking: b }: { booking: DashboardBooking }) {
  const nights = nightsBetween(b.bookingDate, b.checkOutDate);
  const leadGuest = [b.guestFirstName, b.guestLastName].filter(Boolean).join(" ") || b.user?.fullName;
  const contactEmail = b.guestContactEmail || b.user?.email;
  const address = [b.guestAddress, b.guestAddress2, b.guestCity, b.guestRegion, b.guestPostalCode, b.guestCountry]
    .filter(Boolean)
    .join(", ");
  const guests =
    b.adults != null
      ? `${b.adults} adult${b.adults === 1 ? "" : "s"}${b.children ? ` · ${b.children} child${b.children === 1 ? "" : "ren"}` : ""}`
      : null;
  const extras = Array.isArray(b.extras) ? b.extras : [];
  const extrasTotal = extras.reduce((s, x) => s + (Number(x.amount) || 0) * (Number(x.quantity) || 1), 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#ebe3d7] bg-white shadow-[0_1px_2px_rgba(28,22,16,0.04)]">
      {/* Summary strip */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#f0ebe4] bg-gradient-to-r from-[#faf7f1] to-white px-5 py-4">
        <Summary icon={<CalendarRange />} label="Stay">
          {fmtDate(b.bookingDate, false)}
          {b.checkOutDate && <> → {fmtDate(b.checkOutDate)}</>}
        </Summary>
        {nights && <Summary label="Nights">{nights}</Summary>}
        {guests && <Summary icon={<Users />} label="Guests">{guests}</Summary>}
        {b.roomsBooked != null && <Summary icon={<BedDouble />} label="Rooms">{b.roomsBooked}</Summary>}
        <Summary label="Total" className="ml-auto text-right">
          PKR {b.totalAmount.toLocaleString()}
        </Summary>
      </div>

      <div className="grid gap-px bg-[#f0ebe4] md:grid-cols-3">
        <Section title="Lead guest">
          <Field icon={<User />} label="Name" value={leadGuest} />
          <Field
            icon={<Phone />}
            label="Phone"
            value={b.guestPhone}
            href={b.guestPhone ? `tel:${b.guestPhone.replace(/\s+/g, "")}` : undefined}
          />
          <Field icon={<Mail />} label="Email" value={contactEmail} href={contactEmail ? `mailto:${contactEmail}` : undefined} />
          <Field icon={<IdCard />} label="ID document" value={b.guestDocumentNumber} />
        </Section>

        <Section title="Stay">
          <Field icon={<BedDouble />} label="Room / villa" value={b.packageName} sub={b.villaSlug ?? undefined} />
          <Field icon={<Clock />} label="Expected arrival" value={b.expectedArrivalTime} />
          <Field icon={<MapPin />} label="Address" value={address || null} />
        </Section>

        <Section title="Payment & terms">
          <Field icon={<CreditCard />} label="Payment method" value={b.paymentMethod ? humanize(b.paymentMethod) : null} />
          <Field
            icon={<FileCheck2 />}
            label="Terms"
            value={
              b.termsAccepted
                ? `Accepted${b.termsAcceptedAt ? ` · ${new Date(b.termsAcceptedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}` : ""}`
                : "Not accepted"
            }
            tone={b.termsAccepted ? "good" : "warn"}
          />
          <Field icon={<Receipt />} label="Reference" value={b.reference} mono />
        </Section>
      </div>

      {(b.specialRequests || b.notes || b.extrasNote || extras.length > 0) && (
        <div className="grid gap-3 border-t border-[#f0ebe4] p-5 md:grid-cols-2">
          {b.specialRequests && (
            <Note icon={<MessageSquareText />} title="Special requests">
              {b.specialRequests}
            </Note>
          )}
          {b.notes && (
            <Note icon={<StickyNote />} title="Staff notes">
              {b.notes}
            </Note>
          )}
          {(b.extrasNote || extras.length > 0) && (
            <Note icon={<Receipt />} title="Extras">
              {b.extrasNote && <p>{b.extrasNote}</p>}
              {extras.length > 0 && (
                <ul className="mt-1 divide-y divide-[#efe6d6]">
                  {extras.map((x, i) => (
                    <li key={`${x.title}-${i}`} className="flex justify-between gap-3 py-1.5">
                      <span>
                        {x.title}
                        {x.quantity > 1 && <span className="text-[#8a8278]"> × {x.quantity}</span>}
                      </span>
                      <span className="tabular-nums font-semibold">
                        {x.amount > 0 ? `PKR ${(x.amount * (x.quantity || 1)).toLocaleString()}` : "—"}
                      </span>
                    </li>
                  ))}
                  {extrasTotal > 0 && (
                    <li className="flex justify-between gap-3 pt-2 font-semibold">
                      <span>Extras total</span>
                      <span className="tabular-nums">PKR {extrasTotal.toLocaleString()}</span>
                    </li>
                  )}
                </ul>
              )}
            </Note>
          )}
        </div>
      )}
    </div>
  );
}

function Summary({
  icon,
  label,
  children,
  className,
}: {
  icon?: React.ReactNode;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7b3a]">{label}</p>
      <p className="mt-0.5 flex items-center gap-1.5 font-sans text-[14px] font-semibold text-[#1a1816] [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-[#b8a07a]">
        {icon}
        <span>{children}</span>
      </p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white px-5 py-4">
      <p className="mb-3 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7b3a]">{title}</p>
      <dl className="space-y-3">{children}</dl>
    </div>
  );
}

function Field({
  icon,
  label,
  value,
  sub,
  href,
  mono,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
  sub?: string;
  href?: string;
  mono?: boolean;
  tone?: "good" | "warn";
}) {
  const valueCls = `font-sans text-[13px] font-medium break-words ${mono ? "font-mono text-[12px]" : ""} ${
    tone === "good" ? "text-emerald-800" : tone === "warn" ? "text-amber-800" : "text-[#1a1816]"
  }`;
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f6f1e8] text-[#9a7b3a] [&_svg]:h-3.5 [&_svg]:w-3.5">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="font-sans text-[11px] text-[#8a8278]">{label}</dt>
        <dd className={valueCls}>
          {!value ? (
            <span className="text-[#b5ada3]">Not provided</span>
          ) : href ? (
            <a href={href} className="text-[#7a6129] underline-offset-2 hover:underline">
              {value}
            </a>
          ) : (
            value
          )}
          {value && sub && <span className="block font-mono text-[11px] font-normal text-[#8a8278]">{sub}</span>}
        </dd>
      </div>
    </div>
  );
}

function Note({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#efe6d6] bg-[#fdfaf4] px-4 py-3">
      <p className="mb-1.5 flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a6129] [&_svg]:h-3.5 [&_svg]:w-3.5">
        {icon}
        {title}
      </p>
      <div className="whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-[#3d3830]">{children}</div>
    </div>
  );
}
