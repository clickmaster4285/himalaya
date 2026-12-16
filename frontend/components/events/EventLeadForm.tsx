"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CalendarDays, CheckCircle2, Loader2, Lock, Phone, User, Users } from "lucide-react";
import { submitInquiry } from "@/lib/submit-inquiry-client";
import { SITE_CONTACT, telHref } from "@/lib/site-contact";

/**
 * Short, phone-first lead form for paid-traffic landing pages (/events/*).
 * Posts to /api/inquiries (same Backend pipeline as every other site form: saved to the
 * Inquiry collection + staff email + guest confirmation when an email is given) and fires
 * the GA4 `enquiry_submit` key event through submitInquiry → pushConversion.
 */

const ATTRIBUTION_KEY = "hv_ad_attribution";
const ATTRIBUTION_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];

const DEFAULT_GUEST_OPTIONS = ["Up to 30", "30 – 60", "60 – 100", "100 – 120", "More than 120", "Not sure yet"];

/** Keep the ad click attribution for the session, so it survives in-site navigation before the submit. */
function readAttribution(): Record<string, string> {
  const fromUrl: Record<string, string> = {};
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of ATTRIBUTION_PARAMS) {
      const value = params.get(key);
      if (value) fromUrl[key] = value.slice(0, 150);
    }
    if (Object.keys(fromUrl).length > 0) {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const stored = sessionStorage.getItem(ATTRIBUTION_KEY);
    return stored ? (JSON.parse(stored) as Record<string, string>) : {};
  } catch {
    return fromUrl;
  }
}

function todayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

type Props = {
  /** Inquiry `source`, also sent as the GA4 `form` param, e.g. "event-hero-valima". */
  source: string;
  /** Human label of the event, written into the inquiry, e.g. "Walima / Valima reception". */
  eventLabel: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  guestLabel?: string;
  guestOptions?: string[];
  /** "hero" sits on a photo; "section" sits on a light background. */
  variant?: "hero" | "section";
  id?: string;
};

type Fields = { fullName: string; phone: string; email: string; date: string; guests: string; notes: string; website: string };

const EMPTY: Fields = { fullName: "", phone: "", email: "", date: "", guests: "", notes: "", website: "" };

export default function EventLeadForm({
  source,
  eventLabel,
  heading = "Check Your Date",
  subheading = "Get availability and a quote from our events team, usually the same day.",
  submitLabel = "Check Availability & Price",
  guestLabel = "Number of guests",
  guestOptions = DEFAULT_GUEST_OPTIONS,
  variant = "hero",
  id,
}: Props) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "form", string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submittedName, setSubmittedName] = useState("");
  const inFlight = useRef(false);
  const attribution = useRef<Record<string, string>>({});
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    attribution.current = readAttribution();
    setMinDate(todayIso());
  }, []);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Fields] || errors.form) setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
  };

  const validate = (): boolean => {
    const next: typeof errors = {};
    if (fields.fullName.trim().length < 2) next.fullName = "Please enter your name";
    const digits = fields.phone.replace(/\D/g, "");
    if (!digits) next.phone = "Please enter your phone / WhatsApp number";
    else if (digits.length < 10 || digits.length > 15) next.phone = "Please enter a valid phone number, e.g. 0300 1234567";
    if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Please enter a valid email, or leave it blank";
    if (!fields.guests) next.guests = "Please choose a guest range";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    if (!validate()) return;

    // Honeypot filled → a bot. Pretend success, send nothing.
    if (fields.website) {
      setStatus("success");
      return;
    }

    inFlight.current = true;
    setStatus("submitting");

    const utm = Object.entries(attribution.current).map(([k, v]) => `${k}: ${v}`);
    const message = [
      `EVENT ENQUIRY: ${eventLabel}`,
      `Preferred date: ${fields.date || "Flexible / not decided"}`,
      `Guests: ${fields.guests}`,
      `Phone / WhatsApp: ${fields.phone.trim()}`,
      fields.notes.trim() ? `Notes: ${fields.notes.trim()}` : "",
      utm.length ? `\n${utm.join("\n")}` : "",
      `Form: ${source}`,
      `Page: ${window.location.href.split("#")[0].slice(0, 300)}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const result = await submitInquiry({
        fullName: fields.fullName.trim(),
        email: fields.email.trim(),
        phone: fields.phone.trim(),
        checkInDate: fields.date || null,
        numberOfGuests: fields.guests,
        message,
        source,
      });

      if (!result.ok) {
        setErrors({ form: result.error });
        setStatus("idle");
        return;
      }

      setSubmittedName(fields.fullName.trim().split(/\s+/)[0] ?? "");
      setFields(EMPTY);
      setStatus("success");
    } catch {
      setErrors({ form: `Something went wrong. Please call or WhatsApp us on ${SITE_CONTACT.phoneDisplay}.` });
      setStatus("idle");
    } finally {
      inFlight.current = false;
    }
  };

  const onHero = variant === "hero";
  const waLink = (text: string) => `${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`;
  const whatsappHref = waLink(
    `Hi, I just sent an enquiry for a ${eventLabel} at Himalaya Villas. Could you share availability and a quote?`,
  );
  const whatsappDirectHref = waLink(
    `Hi, I'm interested in booking a ${eventLabel} at Himalaya Villas. Could you share availability and a quote?`,
  );

  const card = onHero
    ? "rounded-2xl bg-white/95 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/40 backdrop-blur md:p-7"
    : "rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-[0_20px_60px_rgba(40,30,15,0.10)] md:p-8";

  const inputBase =
    "w-full rounded-lg border bg-white py-3 pl-10 pr-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#c9a55b] focus:ring-2 focus:ring-[#c9a55b]/25";
  const border = (key: keyof Fields) => (errors[key] ? "border-red-500" : "border-neutral-300");

  if (status === "success") {
    return (
      <div id={id} className={`${card} scroll-mt-28 text-center`} role="status" aria-live="polite">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f4ecde]">
          <CheckCircle2 className="h-7 w-7 text-[#9a7b3a]" />
        </div>
        <h3 className="font-display mt-4 text-2xl text-neutral-900">
          Thank you{submittedName ? `, ${submittedName}` : ""}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Your enquiry has reached our events team. We will call or WhatsApp you shortly to confirm your date and
          share a quote.
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Want a faster reply?</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1fb257]"
          >
            WhatsApp Us
          </a>
          <a
            href={telHref()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 px-4 py-3 text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-xs font-medium text-neutral-500 underline underline-offset-4 hover:text-neutral-800"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div id={id} className={`${card} scroll-mt-28`}>
      <h2 className="font-display text-2xl leading-tight text-neutral-900 md:text-[1.75rem]">{heading}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{subheading}</p>

      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-3" aria-busy={submitting}>
        {errors.form && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <p className="text-sm text-red-800">
              {errors.form}{" "}
              <a href={telHref()} className="font-semibold underline">
                {SITE_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>
        )}

        <div>
          <label htmlFor={`${source}-name`} className="sr-only">Full name</label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              id={`${source}-name`}
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your name *"
              value={fields.fullName}
              onChange={update}
              aria-invalid={Boolean(errors.fullName)}
              className={`${inputBase} ${border("fullName")}`}
            />
          </div>
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-phone`} className="sr-only">Phone or WhatsApp number</label>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              id={`${source}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Phone / WhatsApp number *"
              value={fields.phone}
              onChange={update}
              aria-invalid={Boolean(errors.phone)}
              className={`${inputBase} ${border("phone")}`}
            />
          </div>
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${source}-date`} className="mb-1 block text-[11px] font-medium text-neutral-500">
              Event date
            </label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id={`${source}-date`}
                name="date"
                type="date"
                min={minDate}
                value={fields.date}
                onChange={update}
                className={`${inputBase} ${border("date")} pr-2`}
              />
            </div>
          </div>
          <div>
            <label htmlFor={`${source}-guests`} className="mb-1 block text-[11px] font-medium text-neutral-500">
              {guestLabel} *
            </label>
            <div className="relative">
              <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <select
                id={`${source}-guests`}
                name="guests"
                value={fields.guests}
                onChange={update}
                aria-invalid={Boolean(errors.guests)}
                className={`${inputBase} ${border("guests")} appearance-none pr-2 ${fields.guests ? "" : "text-neutral-400"}`}
              >
                <option value="">Select</option>
                {guestOptions.map((option) => (
                  <option key={option} value={option} className="text-neutral-900">
                    {option}
                  </option>
                ))}
              </select>
            </div>
            {errors.guests && <p className="mt-1 text-xs text-red-600">{errors.guests}</p>}
          </div>
        </div>

        <div>
          <label htmlFor={`${source}-email`} className="sr-only">Email (optional)</label>
          <input
            id={`${source}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email (optional)"
            value={fields.email}
            onChange={update}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${border("email")} pl-3`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        {!onHero && (
          <div>
            <label htmlFor={`${source}-notes`} className="sr-only">Anything else</label>
            <textarea
              id={`${source}-notes`}
              name="notes"
              rows={3}
              placeholder="Anything else? Indoor or lawn, menu, rooms needed… (optional)"
              value={fields.notes}
              onChange={update}
              className={`${inputBase} resize-none pl-3`}
            />
          </div>
        )}

        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" value={fields.website} onChange={update} />
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c9a55b] px-5 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-[#1b1407] shadow-lg shadow-[#c9a55b]/25 transition hover:bg-[#b8934a] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            submitLabel
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-neutral-500">
          <Lock className="h-3 w-3" /> No obligation. We only use your number to reply to this enquiry.
        </p>
      </form>

      <div className="mt-4 flex items-center gap-3 border-t border-neutral-200 pt-4 text-xs text-neutral-600">
        <span>Prefer to talk?</span>
        <a href={telHref()} className="font-semibold text-neutral-900 underline-offset-4 hover:underline">
          {SITE_CONTACT.phoneDisplay}
        </a>
        <span className="text-neutral-300">|</span>
        <a
          href={whatsappDirectHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1a9e4b] underline-offset-4 hover:underline"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
