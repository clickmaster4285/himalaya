import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Building2,
  CalendarCheck,
  Car,
  Check,
  ChefHat,
  Heart,
  Leaf,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventFAQs from "@/components/EventFAQs";
import EventLeadForm from "@/components/events/EventLeadForm";
import EventMobileCtaBar from "@/components/events/EventMobileCtaBar";

export type NikahEventData = {
  title: string;
  description: string;
  longDescription: string;
  intro?: string[];
  whyChoose?: { title: string; text: string }[];
  venues?: { name: string; description: string }[];
  venueGuide?: { heading: string; paragraphs: string[] }[];
  timeline?: { phase: string; items: string[] }[];
  features: string[];
  category: string;
  faqs: Array<{ question: string; answer: string }>;
};

export type RelatedNikahEvent = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

const whyChooseIcons = [Users, ChefHat, Sparkles, Building2, Car];

const EVENT_LABEL = "Nikah / wedding reception";

const heroPoints = [
  "22 rooms on the same property for family staying overnight",
  "Hall, lawn or private room, matched to your guest count",
  "Halal in-house catering, with a menu tasting",
  "Villa rooms on site, so family can stay the night",
];

const quickFacts = [
  { icon: MapPin, value: "1 hr 20 min", label: "from Islamabad" },
  { icon: Users, value: "Hall or lawn", label: "matched to your guest count" },
  { icon: BedDouble, value: "22 rooms", label: "on the same property" },
  { icon: Heart, value: "Full estate", label: "bookable for your family" },
];

const venueImages = ["/assets/nikah-night-stage.png", "/assets/nikah-aerial-lawn.png", "/assets/nikah-ceremony-setup.png"];
const venueTags = ["Indoor · Reception dinner", "Outdoor · Open-air Nikah", "Intimate · Close family"];

const galleryImages = [
  {
    src: "/assets/nikah-hero-night.png",
    alt: "Night nikah stage with floral arch and crystal curtain",
    title: "Evening Stage",
    subtitle: "Crystal drape & gold seating",
    className: "md:col-span-2 md:row-span-2 md:min-h-[520px] min-h-[280px]",
  },
  {
    src: "/assets/nikah-aerial-lawn.png",
    alt: "Aerial view of nikah lawn with fountain and mountain backdrop at dusk",
    title: "Venue Overview",
    subtitle: "Fountain, lawn & terrace views",
    className: "md:col-span-1 md:row-span-1 min-h-[240px]",
  },
  {
    src: "/assets/nikah-ceremony-setup.png",
    alt: "Daytime nikah setup with guest chairs and floral arch",
    title: "Ceremony Setup",
    subtitle: "Cross-back chairs on the lawn",
    className: "md:col-span-1 md:row-span-1 min-h-[240px]",
  },
  {
    src: "/assets/nikah-stage-close.png",
    alt: "Close-up of tufted gold sofa and floral arch with mountain view",
    title: "Stage Detail",
    subtitle: "Premium floral arch styling",
    className: "md:col-span-1 md:row-span-2 min-h-[320px]",
  },
  {
    src: "/assets/nikah-lawn.png",
    alt: "Guest seating arrangement facing the nikah stage",
    title: "Guest Seating",
    subtitle: "Lantern-lit lawn layout",
    className: "md:col-span-1 md:row-span-1 min-h-[240px]",
  },
  {
    src: "/assets/nikah-catering.png",
    alt: "Wedding dessert and catering display with gold accents",
    title: "Dessert Display",
    subtitle: "Gold platters & candlelight",
    className: "md:col-span-1 md:row-span-1 min-h-[240px]",
  },
  {
    src: "/assets/nikah-buffet.png",
    alt: "Traditional wedding buffet with desserts and warm evening lighting",
    title: "Reception Buffet",
    subtitle: "Curated dining spread",
    className: "md:col-span-2 md:row-span-1 min-h-[260px]",
  },
];

export default function NikahWeddingPage({
  event,
  related,
  children,
}: {
  event: NikahEventData;
  related: RelatedNikahEvent[];
  children?: React.ReactNode;
}) {
  const intro = event.intro ?? [];
  const whyChoose = event.whyChoose ?? [];
  const venues = event.venues ?? [];
  const timeline = event.timeline ?? [];
  const venueGuide = event.venueGuide ?? [];

  return (
    <div className="min-h-screen bg-[#faf7f1] pb-16 text-neutral-900 lg:pb-0">
      <section className="relative overflow-hidden">
        <Image
          src="/assets/nikah-hero-night.png"
          alt="Night nikah stage with peach floral arch, crystal curtain, and gold seating at Himalaya Villas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        <Navbar />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-32 md:pt-40 lg:min-h-[92vh] lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/95 backdrop-blur-sm">
              <Heart className="h-3.5 w-3.5 text-[#c9a55b]" />
              Nikah Venue · Bhurban, Murree
            </p>
            <h1 className="font-display max-w-2xl text-4xl leading-[1.08] text-white md:text-6xl">
              Nikah &amp; Wedding Reception Venue in Bhurban, Murree
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
              Himalaya Villas and Resort hosts Nikah ceremonies and wedding receptions in Bhurban, Murree, about 1
              hour 20 minutes from Islamabad. Families use the hall, the lawn or the Private Hall, with halal catering
              from the in-house kitchen, and 22 rooms on the same property let relatives stay overnight. Each event is
              quoted on date, guest count and menu.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
              A hillside estate in Bhurban for your Nikah, Walima and the family who travel for it. Calm for the
              ceremony, beautiful for the photographs, and about 1 hour 20 minutes from Islamabad.
            </p>
            <ul className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-white/95">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c9a55b]">
                    <Check className="h-3 w-3 text-[#1b1407]" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 hidden flex-wrap gap-3 lg:flex">
              <a
                href="#gallery"
                className="rounded-md border border-white/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-neutral-900"
              >
                View Gallery
              </a>
            </div>
          </div>

          <EventLeadForm
            id="quote"
            source="event-hero-nikah"
            eventLabel={EVENT_LABEL}
            heading="Check Your Nikah Date"
            subheading="Tell us your date and guest count. Our events team replies with availability and a quote, usually the same day."
          />
        </div>
      </section>

      {/* Desktop: everything after the hero sits beside a quote form that stays in view down to the footer. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0">
      <section className="border-b border-[#eadfcd] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-8 md:grid-cols-4 md:py-10">
          {quickFacts.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3 md:justify-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4ecde] text-[#9a7b3a]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl leading-none text-neutral-900 md:text-2xl">{value}</p>
                <p className="mt-1 text-xs text-neutral-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {intro.length > 0 && (
        <section className="border-b border-[#eadfcd] bg-[#faf7f1] py-14 md:py-20">
          <div className="mx-auto max-w-3xl space-y-5 px-6 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Your Nikah, Your Way</p>
            <h2 className="font-display text-3xl text-neutral-900 md:text-4xl">A destination Nikah near Islamabad</h2>
            {intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-neutral-600 md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      {whyChoose.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Why Choose Us</p>
              <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-5xl">
                Why Couples Choose Himalaya Villas and Resort for their Nikah Ceremony
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {whyChoose.map((item, index) => {
                const Icon = whyChooseIcons[index] ?? Sparkles;
                return (
                  <div
                    key={item.title}
                    className={`group relative overflow-hidden rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c9a55b]/60 hover:shadow-[0_20px_50px_rgba(40,30,15,0.10)] md:p-8 ${
                      index === whyChoose.length - 1 && whyChoose.length % 2 === 1 ? "md:col-span-2" : ""
                    }`}
                  >
                    <span className="pointer-events-none absolute right-6 top-4 font-display text-6xl leading-none text-[#f4ecde] transition group-hover:text-[#efe2c9]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c1914] text-[#c9a55b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="relative text-lg font-semibold text-neutral-900 md:text-xl">{item.title}</h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {venues.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Our Venues</p>
              <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-5xl">Our Nikah &amp; Reception Venues</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {venues.map((venue, index) => (
                <article
                  key={venue.name}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#eadfcd] bg-[#faf7f1] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(40,30,15,0.12)]"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={venueImages[index] ?? venueImages[0]}
                      alt={venue.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7b3a] backdrop-blur">
                      {index === 1 ? <Leaf className="h-3.5 w-3.5" /> : <Building2 className="h-3.5 w-3.5" />}
                      {venueTags[index] ?? "Venue"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl text-neutral-900 md:text-2xl">{venue.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 md:text-base">{venue.description}</p>
                    <a
                      href="#quote"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a7b3a] transition group-hover:gap-2.5"
                    >
                      Check availability <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {venueGuide.length > 0 && (
        <section className="border-t border-[#eadfcd] bg-[#faf7f1] py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">The Setting</p>
              <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-5xl">
                Celebrating in the Bhurban Hills
              </h2>
            </div>
            <div className="space-y-12">
              {venueGuide.map((block) => (
                <div key={block.heading}>
                  <h3 className="font-display text-2xl text-neutral-900 md:text-3xl">{block.heading}</h3>
                  <div className="mt-4 space-y-4">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-neutral-600 md:text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="gallery" className="bg-[#f4ecde] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center md:mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Visual Gallery</p>
            <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-5xl">Every moment, beautifully captured</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600">
              From the Nikah itself to the Walima reception — a complete look at how your celebration comes
              together at Himalaya Villas and Resort.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[minmax(180px,auto)]">
            {galleryImages.map((item) => (
              <article
                key={item.src}
                className={`group relative overflow-hidden rounded-[24px] border border-[#e7dbc6] bg-white shadow-[0_20px_50px_rgba(40,30,15,0.08)] ${item.className}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-90 transition group-hover:from-black/85" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e8c97a]">{item.subtitle}</p>
                  <h3 className="font-display mt-1 text-xl text-white md:text-2xl">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-1">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Packages</p>
              <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-4xl">
                What&apos;s Included in Our Nikah &amp; Wedding Packages
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {event.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 rounded-2xl border border-[#eadfcd] bg-[#faf7f1] p-4 transition hover:border-[#c9a55b]/60 hover:bg-white hover:shadow-sm">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c9a55b] text-white">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span className="text-sm text-neutral-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-[#1c1914] p-6 text-white md:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9a55b]">How pricing works</p>
                <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
                  There is no fixed catalogue rate. Your quote is built from the date, guest count, menu, décor and how
                  many villa rooms the family needs, so you only pay for what your celebration uses. Send the form and
                  we will come back with availability and a written quote. Overnight rooms for your family start from
                  PKR 16,000 per night with breakfast for two, and the full estate is PKR 229,000 per night.
                </p>
              </div>
            </div>
            <div className="lg:hidden">
              <div>
                <EventLeadForm
                  id="inquiry-form"
                  source="event-section-nikah"
                  eventLabel={EVENT_LABEL}
                  variant="section"
                  heading="Request Your Nikah Quote"
                  subheading="One quote for the venue, menu, décor and rooms, based on your date and guest count."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {timeline.length > 0 && (
        <section className="bg-[#faf7f1] py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">Planning Guide</p>
              <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-4xl">
                Planning Your Nikah: A Simple Timeline
              </h2>
            </div>
            <div className="space-y-6">
              {timeline.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-sm md:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4ecde] text-[#9a7b3a]">
                      <CalendarCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">{step.phase}</h3>
                      <ul className="mt-3 space-y-2">
                        {step.items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55b]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#1c1914] py-16 text-white md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Book Your Nikah at Himalaya Villas and Resort</h2>
          <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">
            Every Nikah has its own rhythm — some quiet and reflective, others full of music and celebration. Our
            team&apos;s job is to make sure the venue supports whichever version fits your family, not the other way
            around.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/80 md:text-lg">
            Contact our events team today to check availability, arrange a venue tour, or request a customized
            quotation for your Nikah or wedding reception.
          </p>
          <a
            href="#quote"
            className="mt-8 inline-block rounded-md bg-[#c9a55b] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1b1407] transition hover:bg-[#b8934a]"
          >
            Check My Date
          </a>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl text-neutral-900 md:text-4xl">FAQs</h2>
            <p className="mt-3 text-neutral-600">Practical details for planning your Nikah and reception.</p>
          </div>
          <EventFAQs faqs={event.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#faf7f1] py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 text-center">
              <h2 className="font-display text-3xl text-neutral-900 md:text-4xl">Related Celebrations</h2>
              <p className="mt-3 text-neutral-600">Continue planning the rest of your wedding week.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/events/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#eadfcd] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(40,30,15,0.12)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl text-neutral-900 transition group-hover:text-[#9a7b3a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-600">{item.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a7b3a] transition-all group-hover:gap-2.5">
                      Explore <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {children}
        </div>

        <aside aria-label="Request a Nikah quote" className="hidden border-l border-[#eadfcd] bg-white px-6 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto py-8">
            <EventLeadForm
              id="inquiry-form-desktop"
              source="event-sidebar-nikah"
              eventLabel={EVENT_LABEL}
              variant="section"
              heading="Request Your Nikah Quote"
              subheading="One quote for the venue, menu, décor and rooms, based on your date and guest count."
            />
          </div>
        </aside>
      </div>

      <Footer />
      <EventMobileCtaBar eventLabel={EVENT_LABEL} />
    </div>
  );
}
