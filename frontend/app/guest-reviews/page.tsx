// app/guest-reviews/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbTrail from "@/components/BreadcrumbTrail";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { breadcrumbListItems } from "@/lib/suite-breadcrumbs";
import { withEditedPageSeo } from "@/lib/erp-edits";
import GoogleReviews from "@/components/GoogleReviews";
import VideoTestimonials from "@/components/VideoTestimonials";
import { Star, Quote, PenLine, CalendarCheck } from "lucide-react";

const PAGE_PATH = "/guest-reviews";
const META_TITLE = "Guest Reviews - Himalaya Villas and Resort Murree";
const META_DESCRIPTION =
  "Explore genuine guest reviews and video testimonials of Himalaya Villas and Resort in Murree. Discover what guests say about their stay and experience.";

const baseMetadata = createPageMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: PAGE_PATH,
  keywords: [
    "Himalaya Villas and Resort reviews",
    "guest reviews Murree",
    "Bhurban resort reviews",
    "Himalaya Villas testimonials",
  ],
  ogImage: "/images/articles/article-image11.jpg",
  appendSiteBrand: false,
});

// Title is already branded — emit it exactly as written (no site suffix).
const routeMetadata: Metadata = {
  ...baseMetadata,
  title: { absolute: META_TITLE },
};

/* ------------------------------------------------------------------ */
/*  Breadcrumbs                                                        */
/* ------------------------------------------------------------------ */

const GUEST_REVIEWS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Guest Reviews", href: "/guest-reviews" },
];

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const SITE = "https://himalayavillas.com";
const PAGE_URL = `${SITE}${PAGE_PATH}`;

const GOOGLE_PROFILE_URL =
  "https://www.google.com/maps/place/Himalaya+Villas+and+Resort/@33.941325,73.4427227,17z/data=!4m8!3m7!1s0x38dfd74ab1203d17:0x1de5f92d61bfb6e3!8m2!3d33.941325!4d73.4427227!9m1!1b1!16s%2Fg%2F11svlq49dz?entry=ttu&hl=en";
const GOOGLE_WRITE_REVIEW_URL =
  "https://www.google.com/maps/place/Himalaya+Villas+and+Resort/@33.941325,73.4427227,17z/data=!4m8!3m7!1s0x38dfd74ab1203d17:0x1de5f92d61bfb6e3!8m2!3d33.941325!4d73.4427227!9m1!1b1!16s%2Fg%2F11svlq49dz?entry=ttu&hl=en&action=write";

const videos = [
  {
    id: "guest-testimonial-1",
    title: "Guest Video Testimonial",
    thumbnail: "/images/villas/lux-single.jpg",
    src: "/videos/testimonial-video.mp4",
    poster: "/images/villas/lux-single.jpg",
  },
  {
    id: "guest-testimonial-2",
    title: "Guest Video Testimonial",
    thumbnail: "/images/villas/rak-single4.jpg",
    src: "/videos/testimonial-video2.mp4",
    poster: "/images/villas/rak-single4.jpg",
  },
];

const faqs = [
  {
    question: "Are the Google reviews on this page genuine?",
    answer:
      "Yes. The reviews shown on this page are sourced directly from the official Himalaya Villas and Resort Google Business Profile, along with the overall rating and total review count displayed on Google.",
  },
  {
    question: "Can I see more reviews on Google?",
    answer:
      "Yes. Use the See All on Google button to view the complete set of reviews on our official Google Business Profile.",
  },
  {
    question: "How do I leave a review for Himalaya Villas and Resort?",
    answer:
      "Use the Write a Google Review button to open the review submission page for our official Google Business Profile. You will need to be signed in to a Google account to submit a review.",
  },
  {
    question: "What do guests say about staying at Himalaya Villas and Resort?",
    answer:
      "Guest reviews highlight our accommodation, hospitality, mountain surroundings and overall guest experience in Bhurban, Murree. Read the reviews above and the video testimonials for first-hand guest perspectives.",
  },
];

/* ------------------------------------------------------------------ */
/*  Structured data                                                    */
/* ------------------------------------------------------------------ */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}/#webpage`,
      url: `${PAGE_URL}/`,
      name: META_TITLE,
      description: META_DESCRIPTION,
      isPartOf: { "@id": `${SITE}/#webpage` },
      about: { "@id": `${SITE}/#resort` },
      breadcrumb: { "@id": `${PAGE_URL}/#breadcrumb` },
      hasPart: { "@id": `${PAGE_URL}/#faq` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}/#breadcrumb`,
      itemListElement: breadcrumbListItems(GUEST_REVIEWS_BREADCRUMBS, SITE),
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function GuestReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd items={[{ id: "guest-reviews-schema", data: jsonLd }]} />
      <Navbar />

      {/* Hero — full-bleed background, left-aligned content aligned to max-w-7xl */}
      <section className="relative min-h-[60vh] md:min-h-[68vh] lg:min-h-[72vh] overflow-hidden">
        {/* Background image — slow zoom */}
        <div className="absolute inset-0 animate-[heroZoom_18s_ease-out_forwards]">
          <Image
            src="/assets/outdoor-celebrations.jpg"
            alt="Himalaya Villas and Resort exterior with surrounding mountains and pine forests in Bhurban, Murree"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Black overlay — kept on theme for text legibility */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/55 to-black/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-24 min-h-[60vh] md:min-h-[68vh] lg:min-h-[72vh] flex items-center justify-start">
          <div className="text-left text-white max-w-4xl mr-auto w-full">
            <BreadcrumbTrail
              crumbs={GUEST_REVIEWS_BREADCRUMBS}
              className="mb-6 text-white/75 animate-[fadeUp_0.7s_ease-out_both]"
              linkClassName="hover:text-[#c9a55b]"
              currentClassName="text-white"
            />

            {/* Eyebrow */}
            <div className="flex items-center justify-start gap-3 text-[#c9a55b] text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] mb-6 animate-[fadeUp_0.7s_ease-out_both]">
              <span className="h-px w-8 bg-[#c9a55b]" />
              <span>Guest Experiences</span>
              <span className="h-px w-8 bg-[#c9a55b]" />
            </div>

            {/* H1 */}
            <h1 className="font-display text-4xl md:text-6xl leading-tight mb-6 animate-[fadeUp_0.8s_ease-out_0.1s_both]">
              Guest Reviews
            </h1>

            <p className="text-sm md:text-base text-white/85 max-w-3xl mb-6 animate-[fadeUp_0.8s_ease-out_0.15s_both]">
              Rated 4.8 on Google from over 270 guest reviews · About 1 hour 20 minutes from Islamabad · Breakfast for two included
            </p>



            {/* CTA */}
            <div className="animate-[fadeUp_0.8s_ease-out_0.4s_both]">
              <Link
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-[#c9a55b] text-white text-sm font-semibold rounded-lg hover:bg-[#a98741] transition-colors"
              >
                See All on Google
              </Link>
            </div>
          </div>
        </div>

        {/* Keyframes scoped to the page */}
        <style>{`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes heroZoom {
            from { transform: scale(1.06); }
            to   { transform: scale(1); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to   { opacity: 1; }
          }
          @media (prefers-reduced-motion: reduce) {
            [class*="animate-"] { animation: none !important; }
          }
        `}</style>
      </section>

      {/* Highlights strip — soft fade in */}
      <section className="bg-neutral-900 animate-[fadeIn_0.9s_ease-out_0.5s_both]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          <div className="flex items-center gap-4 py-6 px-4 lg:px-8">
            <Star className="w-6 h-6 text-[#c9a55b] shrink-0" />
            <div>
              <div className="text-white text-sm font-semibold">4.8 on Google</div>
              <div className="text-white/60 text-xs">From 270+ guest reviews</div>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 px-4 lg:px-8">
            <Quote className="w-6 h-6 text-[#c9a55b] shrink-0" />
            <div>
              <div className="text-white text-sm font-semibold">Genuine Reviews</div>
              <div className="text-white/60 text-xs">Sourced from Google</div>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 px-4 lg:px-8">
            <PenLine className="w-6 h-6 text-[#c9a55b] shrink-0" />
            <div>
              <div className="text-white text-sm font-semibold">Video Testimonials</div>
              <div className="text-white/60 text-xs">Hear from our guests</div>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 px-4 lg:px-8">
            <CalendarCheck className="w-6 h-6 text-[#c9a55b] shrink-0" />
            <div>
              <div className="text-white text-sm font-semibold">Short Stays</div>
              <div className="text-white/60 text-xs">Flexible nightly bookings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section id="google-reviews" className="py-16 md:py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 text-[#8b6914] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              <span className="h-px w-6 bg-[#8b6914]" />
              <span>What Our Guests Say</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Google Reviews
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Genuine reviews from the official Himalaya Villas and Resort Google Business Profile.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Each review shows the reviewer, date, star rating and original review content.
            </p>
          </div>

          <GoogleReviews googleProfileUrl={GOOGLE_PROFILE_URL} />

          <div className="mt-10 flex justify-center">
            <Link
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[#c9a55b] text-white text-sm font-semibold rounded-lg hover:bg-[#a98741] transition-colors"
            >
              See All on Google
            </Link>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section id="video-testimonials" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 text-[#8b6914] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              <span className="h-px w-6 bg-[#8b6914]" />
              <span>Hear From Our Guests</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Guest Video Testimonials
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Watch first-hand guest testimonials from Himalaya Villas and Resort in Bhurban, Murree.
            </p>
          </div>

          <VideoTestimonials videos={videos} />
        </div>
      </section>

      {/* Share Your Experience */}
      <section className="py-16 md:py-24 bg-[#faf7f1]">
        <div className="max-w-3xl mx-auto text-center px-6">
          <div className="flex items-center justify-center gap-3 text-[#8b6914] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            <span className="h-px w-6 bg-[#8b6914]" />
            <span>Your Turn</span>
            <span className="h-px w-6 bg-[#8b6914]" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
            Share Your Experience
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Have you stayed at Himalaya Villas and Resort? Share your experience and help future
            guests plan their visit.
          </p>
          <Link
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-[#c9a55b] text-white text-sm font-semibold rounded-lg hover:bg-[#a98741] transition-colors"
          >
            Write a Google Review
          </Link>
        </div>
      </section>

      {/* FAQ */}
      {/* <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Common questions about guest reviews and testimonials.
            </p>
          </div>

          <div className="max-w-4xl mx-auto divide-y divide-gray-100 border-y border-gray-100">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                  <h3 className="font-medium text-neutral-900 group-open:text-[#8b6914] transition-colors">
                    {faq.question}
                  </h3>
                  <span className="mt-0.5 shrink-0 text-[#c9a55b] transition-transform group-open:rotate-45">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section> */}

      {/* Booking CTA */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/villas/lux-single4.jpg"
            alt="Book your stay at Himalaya Villas and Resort, Bhurban, Murree"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-neutral-900/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-[#c9a55b] text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] mb-6">
              <span className="h-px w-8 bg-[#c9a55b]" />
              <span>Reserve Your Stay</span>
              <span className="h-px w-8 bg-[#c9a55b]" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-white mb-6">
              Book Your Stay at Himalaya Villas and Resort
            </h2>
            <p className="text-white/85 leading-relaxed mb-8">
              Experience exceptional hospitality, comfortable accommodation and beautiful mountain
              surroundings in Bhurban, Murree.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="https://himalayavillas.com/book-your-stay"
                className="inline-block px-8 py-3 bg-[#c9a55b] text-white text-sm font-semibold rounded-lg hover:bg-[#a98741] transition-colors"
              >
                Book Your Stay
              </Link>
              <Link
                href="/accommodations/villas"
                className="inline-block px-8 py-3 border border-white/70 text-white text-sm font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Explore Villas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* <section aria-labelledby="occasions-heading" className="bg-[#faf7f1] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 id="occasions-heading" className="font-display text-2xl text-neutral-900 md:text-3xl">
            Plan an occasion
          </h2>
          <ul className="mt-6 grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <li className="flex"><Link href="/events/nikah-wedding-reception" className="flex w-full items-center rounded-xl border border-[#e5e1d8] bg-white px-4 py-3 text-sm text-neutral-800 hover:border-[#c9a55b] hover:text-[#8b6914]">Nikah venue in Bhurban, Murree</Link></li>
            <li className="flex"><Link href="/events/corporate-retreat-packages" className="flex w-full items-center rounded-xl border border-[#e5e1d8] bg-white px-4 py-3 text-sm text-neutral-800 hover:border-[#c9a55b] hover:text-[#8b6914]">Corporate retreat venue near Islamabad</Link></li>
            <li className="flex"><Link href="/events/luxury-honeymoon-packages" className="flex w-full items-center rounded-xl border border-[#e5e1d8] bg-white px-4 py-3 text-sm text-neutral-800 hover:border-[#c9a55b] hover:text-[#8b6914]">Honeymoon stay in Bhurban, Murree</Link></li>
            <li className="flex"><Link href="/events/milestone-birthdays" className="flex w-full items-center rounded-xl border border-[#e5e1d8] bg-white px-4 py-3 text-sm text-neutral-800 hover:border-[#c9a55b] hover:text-[#8b6914]">Birthday party venue near Islamabad</Link></li>
            <li className="flex"><Link href="/events/eid-gatherings-family-reunions" className="flex w-full items-center rounded-xl border border-[#e5e1d8] bg-white px-4 py-3 text-sm text-neutral-800 hover:border-[#c9a55b] hover:text-[#8b6914]">Eid gathering venue in Bhurban</Link></li>
          </ul>
        </div>
      </section> */}

      <Footer />
    </div>
  );
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/guest-reviews", routeMetadata);
}