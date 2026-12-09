import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, CheckCircle2, Heart, MapPin, Sparkles, Users } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { absoluteUrl } from "@/lib/seo/site-config";
import EventsHeroSlider from "@/components/EventsHeroSlider";
import EventQuoteForm from "@/components/EventQuoteForm";
import { createEventSlug } from "@/lib/slugify";
import "./globals.css";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackAndOpen } from "@/lib/trackedClick";
import EventsHero from "@/components/EventsHero";
import { withEditedPageSeo } from "@/lib/erp-edits";

// HIM-TECH-0010: cacheable HTML, regenerated every five minutes.
export const revalidate = 300;

const baseMetadata: Metadata = createPageMetadata({
  title: "Events at Himalaya Villas | Weddings & Celebrations ",
  description:
    "Host weddings, corporate events & celebrations at Himalaya Villas, Bhurban. Scenic mountain venues, indoor-outdoor spaces & full event support.",
  path: "/events",
  keywords: [
    "events Himalaya Villas and Resort",
    "wedding venues Bhurban",
    "nikah venue Murree",
    "destination events Pakistan",
  ],
  ogImage: "/assets/event-hero-1.png",
});

const highlights = [
  {
    icon: <MapPin className="h-5 w-5" />,
    title: "Scenic mountain backdrop",
    text: "A hillside estate view that elevates every ceremony photo and video.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Flexible guest capacity",
    text: "From intimate gatherings to larger celebrations with smooth management.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "Luxury decor execution",
    text: "Elegant floral setups, stage styling, lighting, and coordinated service.",
  },
];

const eventSections = [
  {
    id: 1,
    title: "WEDDINGS & CEREMONIES",
    cards: [
      {
        id: 1,
        title: "Nikkah & Wedding Reception",
        description: "Halal catering, elegant halls & lawns, and expert event planning for your Nikkah.",
        badge: "Popular",
        slug: "nikah-wedding-reception",
      },
      {
        id: 2,
        title: "Mehndi",
        description: "Colorful mehndi celebrations with music, dance, and floral stage design.",
        badge: "Culture",
        slug: "mehndi",
      },
      {
        id: 3,
        title: "Baraat",
        description: "Grand baraat entry and reception-style setup with premium event flow.",
        badge: "Grand",
        slug: "baraat",
      },
      {
        id: 37,
        title: "Dholki & Bridal Shower",
        description: "Intimate pre-wedding celebrations tailored to your family style.",
        badge: "Elegant",
        slug: "dholki-bridal-shower",
      },
      {
        id: 4,
        title: "Valima & Wedding Dinner",
        description: "Refined dining and stage styling for post-nikah celebration.",
        badge: "Premium",
        slug: "valima-wedding-dinner",
      },
      {
        id: 5,
        title: "Engagement Ceremonies",
        description: "Ring ceremony with floral stage, lights, and guest hospitality.",
        badge: "Family",
        slug: "engagement-ceremonies",
      },
    ],
  },
  {
    id: 2,
    title: "MUSIC, CULTURE & ENTERTAINMENT",
    cards: [
      {
        id: 7,
        title: "Sufi & Qawwali Evenings",
        description: "Live spiritual music nights with warm traditional atmosphere.",
        badge: "Live",
        slug: "sufi-qawwali-evenings",
      },
      {
        id: 8,
        title: "Private Musical Concerts",
        description: "Private concerts, including a live band when you ask for one.",
        badge: "Featured",
        slug: "private-musical-concerts",
      },
      {
        id: 9,
        title: "Mushaira & Poetry Evenings",
        description: "Curated poetry gatherings in peaceful mountain ambiance.",
        badge: "Literary",
        slug: "mushaira-poetry-evenings",
      },
      {
        id: 10,
        title: "DJ Nights & Music Parties",
        description: "Energetic dance nights with stage lighting and premium sound.",
        badge: "Party",
        slug: "dj-nights-music-parties",
      },
      {
        id: 12,
        title: "Cultural Shows & Acts",
        description: "Traditional performances to enrich your celebration vibe.",
        badge: "Heritage",
        slug: "cultural-shows-acts",
      },
    ],
  },
  {
    id: 3,
    title: "CORPORATE EVENTS",
    cards: [
      {
        id: 13,
        title: "Corporate Retreat Packages",
        description: "An offsite for one company, including team sessions on the estate.",
        badge: "Business",
        slug: "corporate-retreat-packages",
      },
      {
        id: 14,
        title: "Product Launches & Brand Events",
        description: "Premium venue for memorable product unveilings and showcases.",
        badge: "Branding",
        slug: "product-launches-brand-events",
      },
      {
        id: 15,
        title: "Award Dinners & Gala Nights",
        description: "Elegant formal evenings with stage, dining, and protocol flow.",
        badge: "Luxury",
        slug: "award-dinners-gala-nights",
      },
      {
        id: 16,
        title: "Conferences & Seminars",
        description: "Professional setup with presentation zones and hospitality.",
        badge: "Corporate",
        slug: "conferences-seminars",
      },
      {
        id: 18,
        title: "Exhibitions & Trade Meets",
        description: "Structured event space with guided attendee movement.",
        badge: "Expo",
        slug: "exhibitions-trade-meets",
      },
    ],
  },
  {
    id: 4,
    title: "FAMILY & SOCIAL CELEBRATIONS",
    cards: [
      {
        id: 19,
        title: "Milestone Birthdays",
        description: "Theme-based birthday celebrations for all age groups.",
        badge: "Popular",
        slug: "milestone-birthdays",
      },
      {
        id: 20,
        title: "Eid Gatherings & Family Reunions",
        description: "Large family experiences with full-villa coordination.",
        badge: "Festive",
        slug: "eid-gatherings-family-reunions",
      },
      {
        id: 21,
        title: "Baby Showers & Gender Reveal",
        description: "Soft floral themes and delightful family-focused arrangements.",
        badge: "Family",
        slug: "baby-showers-gender-reveal",
      },
      {
        id: 22,
        title: "Graduation Parties",
        description: "Celebrate big achievements with stylish event staging.",
        badge: "Youth",
        slug: "graduation-parties",
      },
      {
        id: 23,
        title: "Retirement Celebrations",
        description: "Dignified events for honoring long professional journeys.",
        badge: "Respect",
        slug: "retirement-celebrations",
      },
      {
        id: 24,
        title: "Farewells & Send-offs",
        description: "Warm and memorable setups for meaningful goodbyes.",
        badge: "Moments",
        slug: "farewells-send-offs",
      },
    ],
  },
  {
    id: 5,
    title: "EXPERIENCES & ACTIVITIES",
    cards: [
      {
        id: 25,
        title: "Bonfire & Stargazing Nights",
        description: "High-demand evening add-on for guests and families.",
        badge: "Signature",
        slug: "bonfire-stargazing-nights",
      },
      {
        id: 26,
        title: "Guided Trails & Forest Walks",
        description: "Scenic nature experiences for groups and couples.",
        badge: "Nature",
        slug: "guided-trails-forest-walks",
      },
      {
        id: 27,
        title: "Private Chef & Dining Experiences",
        description: "Personalized dining themes and curated food journeys.",
        badge: "Dining",
        slug: "private-chef-dining-experiences",
      },
      {
        id: 28,
        title: "Adventure & Outdoor Activities",
        description: "Thrilling mountain activities designed for safe fun.",
        badge: "Adventure",
        slug: "adventure-outdoor-activities",
      },
      {
        id: 29,
        title: "Workshops & Creative Sessions",
        description: "Hands-on workshops for teams, families, and creators.",
        badge: "Creative",
        slug: "workshops-creative-sessions",
      },
      {
        id: 30,
        title: "Photography & Content Packages",
        description: "Professional coverage for weddings and brand campaigns.",
        badge: "Media",
        slug: "photography-content-packages",
      },
    ],
  },
  {
    id: 6,
    title: "WELLNESS & RETREATS",
    cards: [
      {
        id: 31,
        title: "Yoga & Meditation Retreats",
        description: "A quiet stay, including a low-screen routine when you ask for one.",
        badge: "Wellness",
        slug: "yoga-meditation-retreats",
      },
      {
        id: 36,
        title: "Luxury Honeymoon Packages",
        description: "Private and romantic stays with premium amenities.",
        badge: "Romance",
        slug: "luxury-honeymoon-packages",
      },
    ],
  },
];

const packages = [
  {
    title: "Nikah & Wedding Events",
    text: "Traditional and modern wedding ceremonies with full-stage decor and hospitality.",
    image: "/assets/event-hero-3.png",
    href: "/weddings/nikkah-and-wedding-celebrations-in-the-hills",
  },
  {
    title: "Corporate Retreats",
    text: "Offsite planning for teams with meeting spaces, catering, and stay options.",
    image: "/assets/event-hero-4.png",
    href: "/events/corporate-retreat-packages",
  },
  {
    title: "Social Celebrations",
    text: "Birthdays, anniversaries, and family events with curated themes and support.",
    image: "/assets/event-hero-2.png",
    href: "/events/farewells-send-offs",
  },
];

const process = [
  "Share your date and guest count",
  "Get a tailored package and decor proposal",
  "Confirm booking and final checklist",
  "Enjoy a fully managed event day",
];

const eventsJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Events and Experiences at Himalaya Villas and Resort",
  description: "Luxury destination events and wedding experiences in Bhurban",
  url: absoluteUrl("/events"),
};

const mostBooked = [
  { href: "/events/nikah-wedding-reception", title: "Nikah & Wedding Reception", text: "Nikah venue in Bhurban, Murree" },
  { href: "/events/corporate-retreat-packages", title: "Corporate Retreats", text: "Corporate retreat venue near Islamabad" },
  { href: "/events/luxury-honeymoon-packages", title: "Honeymoon Stays", text: "Honeymoon stay in Bhurban, Murree" },
  { href: "/events/milestone-birthdays", title: "Milestone Birthdays", text: "Birthday venue near Islamabad" },
  { href: "/events/eid-gatherings-family-reunions", title: "Eid Gatherings", text: "Eid and family reunion venue" },
];

export default function EventsPage() {

  return (
    <div className="min-h-screen bg-white">
      <JsonLd items={[{ id: "hv-jsonld-events-page", data: eventsJsonLd }]} />

     {/* Hero Section - Left Aligned with Card Width */}
{/* Hero Section - Left aligned content with form on right */}
<section className="relative min-h-[780px] w-full overflow-hidden">
  <EventsHeroSlider alt="Luxury events at Himalaya Villas and Resort" priority />
  <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

  <Navbar />

     <EventsHero />


  
</section>



      <section aria-labelledby="most-booked-heading" className="border-b border-[#e8dfcf] bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <h2 id="most-booked-heading" className="mb-5 text-center text-sm font-semibold uppercase tracking-[0.16em] text-neutral-800">
            Most booked
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {mostBooked.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-neutral-200 bg-[#faf7f1] p-4 text-center transition hover:-translate-y-0.5 hover:border-[#d8c093] hover:shadow-md"
              >
                <span className="block text-sm font-semibold text-neutral-900">{item.title}</span>
                <span className="mt-1 block text-xs text-neutral-600">{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f1] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-xl border border-[#e8dfcf] bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex rounded-full bg-[#f4ecde] p-2 text-[#9a7b3a]">{item.icon}</div>
              <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
  <h2 className="font-display text-3xl md:text-4xl text-neutral-900">
    Explore Our Event Categories
  </h2>
  <p className="mt-3 mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-neutral-600">
    Explore our curated event experiences, from destination weddings and
    corporate retreats to private celebrations, each thoughtfully designed to
    create unforgettable memories in the heart of the Himalayas.
  </p>
</div>

          {eventSections.map((section) => (
            <div key={section.id} className="mb-12">
              <h3 className="mb-5 text-center text-sm md:text-base font-semibold tracking-[0.16em] text-neutral-800">{section.title}</h3>
              <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                {section.cards.map((card, cardIndex) => (
                  <Link
                    key={card.id}
                    href={`/events/${card.slug}`}
                    className="event-card group rounded-xl border border-neutral-200/90 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#d8c093] hover:shadow-[0_14px_34px_rgba(18,18,18,0.12)]"
                    style={{ animationDelay: `${cardIndex * 70}ms` }}
                  >



                  <span className="mb-3 inline-block rounded-full bg-[hsl(156,48%,14%)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary transition group-hover:scale-105">
  {card.badge}
</span>




                    
                    <h4 className="text-sm font-semibold text-neutral-900 leading-snug min-h-[34px] transition-colors duration-300 group-hover:text-[#7a5a1d]">
                      {card.title}
                    </h4>
                    <p className="mt-2 text-[12px] leading-relaxed text-neutral-600 min-h-[52px]">
                      {card.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#9a7b3a] transition-all duration-300 group-hover:gap-2 group-hover:text-[#6f531f]">
                      Learn More
                      <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
  <h2 className="font-display text-3xl md:text-4xl text-neutral-900">
    Featured Event Sections
  </h2>
  <p className="mt-3 mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-neutral-600">
    Discover thoughtfully designed spaces for weddings, corporate gatherings,
    private celebrations, and unforgettable moments surrounded by the beauty of
    the Himalayas.
  </p>
</div>

          <div className="grid gap-8 md:grid-cols-3">
            {packages.map((pkg) => (
              <article key={pkg.title} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-56 w-full">
                  <Image src={pkg.image} alt={pkg.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-neutral-900">{pkg.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{pkg.text}</p>
                  <Link href={pkg.href} className="mt-5 inline-block text-xs font-semibold uppercase tracking-wider text-[#9a7b3a] hover:text-[#6e5527]">
                    Learn More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-16 md:py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl">How We Plan Your Event</h2>
          <p className="mt-3 text-sm md:text-base text-white/80">Fast and simple process so your form submission turns into a confirmed event smoothly.</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {process.map((step, idx) => (
              <div key={step} className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 p-4 text-left">
                <div className="rounded-full bg-white/15 p-2">
                  {idx === 0 ? <Calendar className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                </div>
                <p className="text-sm text-white/90">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/events", baseMetadata);
}
