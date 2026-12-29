import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, BedDouble, Calendar, Check, ChefHat, Heart, MapPin, ShieldCheck, Sparkles, Users } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { absoluteUrl } from "@/lib/seo/site-config";
import { SITE_CONTACT } from "@/lib/site-contact";
import EventQuoteForm from "@/components/EventQuoteForm";
import EventFAQs from "@/components/EventFAQs";
import NikahWeddingPage from "@/components/events/NikahWeddingPage";
import EventLeadForm from "@/components/events/EventLeadForm";
import EventMobileCtaBar from "@/components/events/EventMobileCtaBar";
import { RelatedGuides } from "@/components/seo/RelatedGuides";
import { isLegacyRedirectSource } from "@/lib/seo/legacy-redirects";
import { RESORT_REF } from "@/lib/seo/resort-schema";
import { withEditedPageSeo } from "@/lib/erp-edits";
import CmsRoute, { cmsRouteMetadata } from "@/components/cms/CmsRoute";
import { Rich, richTextToString, type RichText } from "@/components/events/RichText";

// Event data mapping
const eventDetails: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  image: string;
  category: string;
  galleryImages?: string[];
    metaTitle?: string;
  /**
   * Exact <title>, emitted as written (formatTitle would rewrite a trailing
   * "| Himalaya Villas" to the long brand suffix). Used by the Google Ads
   * landing pages, whose titles are set to a fixed length.
   */
  titleTag?: string;
  metaDescription?: string;
  capacity?: string;
  /** Overrides for stay-style pages built on the event template (e.g. honeymoon). */
  capacityHeading?: string;
  /** Extra block inside the capacity box, under the capacity text. */
  capacityExtra?: { heading: string; paragraphs?: string[]; bullets?: string[] };
  facilities?: string;
  seasonalLimits?: string[];
  enquire?: { text: string; whatsappText?: string };
  /** Search / AI opening answer, rendered as the first paragraph under the H1. */
  openingAnswer?: string;
  /** Replaces the event quote form in the sidebar with a direct booking link. */
  bookStayHref?: string;
  guideLinks?: { href: string; title: string }[];
  location?: string;
  priceFrom?: string;
  cta?: {
    heading: string;
    body: string;
    whatsapp: string;
  };
  /** Optional H1 override for the hero (defaults to `title`). */
  h1?: string;
  sections?: {
    heading: string;
    paragraphs?: RichText[];
    /** Paragraphs rendered AFTER the bullet list. */
    paragraphsAfter?: RichText[];
    bullets?: RichText[];
    table?: { headers: string[]; rows: string[][] };
  }[];
  intro?: string[];
  /** Inline internal links inside intro paragraphs (blogs-style). */
  introLinks?: { paragraph: number; text: string; href: string }[];
  whyChoose?: { title: string; text: string }[];
  venues?: { name: string; description: string }[];
  /** Long-form setting/location copy rendered on the Nikkah page. */
  venueGuide?: { heading: string; paragraphs: RichText[] }[];
  timeline?: { phase: string; items: string[] }[];
  /** Heading for the gallery block (defaults to "Gallery"). */
  galleryHeading?: string;
  /**
   * Paid-ads landing layout: split hero with an above-the-fold lead form, a fact strip,
   * highlight cards and a mobile sticky Call / WhatsApp / Quote bar.
   */
  landing?: {
    /** Written into the inquiry and WhatsApp messages, e.g. "Walima / Valima reception". */
    eventLabel: string;
    kicker: string;
    /** First paragraph under the H1 (search / AI answer), shown before heroText. */
    openingAnswer?: string;
    /** Second hero paragraph; leave out when openingAnswer is the only one. */
    heroText?: string;
    heroPoints: string[];
    /** Inquiry `source` + GA4 `form` param prefix, e.g. "valima" → event-hero-valima / event-section-valima. */
    formKey: string;
    formHeading: string;
    formSubheading: string;
    submitLabel?: string;
    guestLabel?: string;
    guestOptions?: string[];
    facts: { value: string; label: string }[];
    /** Table shown between the fact strip and the highlight cards. */
    optionsTable?: { headers: string[]; rows: string[][] };
    highlightsKicker: string;
    highlightsHeading: string;
    highlights: { title: string; text: RichText }[];
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}> = {
  "nikah-wedding-reception": {
    title: "Nikah & Wedding Reception Venue - Himalaya Villas and Resort",
    metaTitle: "Nikah & Nikkah Venue in Murree, Bhurban | Himalaya Villas",
    titleTag: "Nikah & Nikkah Venue in Murree, Bhurban | Himalaya Villas",
    metaDescription:
      "Nikah and wedding reception venue in Bhurban, Murree, 1 hr 20 min from Islamabad. Hall, lawn or Private Hall, halal catering and 22 rooms on site.",
    description: "Sacred Nikah ceremonies and elegant wedding receptions in Bhurban, Murree.",
    /** Same text as the opening paragraph in NikahWeddingPage (used for the Service schema). */
    openingAnswer:
      "Himalaya Villas and Resort hosts Nikah ceremonies and wedding receptions in Bhurban, Murree, about 1 hour 20 minutes from Islamabad. Families use the hall, the lawn or the Private Hall, with halal catering from the in-house kitchen, and 22 rooms on the same property let relatives stay overnight. Each event is quoted on date, guest count and menu.",
    longDescription:
      "Host your Nikah & wedding reception at Himalaya Villas and Resort. Halal catering, elegant halls & lawns, expert event planning. Book your date today!",
    features: [
      "Venue rental for your chosen hall or lawn",
      "Basic stage and seating setup",
      "Sound system for the Nikah khutbah, vows, and speeches",
      "In-house catering menu options (halal in-house kitchen)",
      "Event coordination staff on the day",
      "Standard décor package, with upgrades available",
      "Parking and guest assistance",
    ],
    image: "/assets/nikah-hero-night.png",
    category: "Weddings & Ceremonies",
    // No `intro`: the "Your Nikah, Your Way" section was removed in ERP Page Editing (merged here).
    whyChoose: [
      {
        title: "A venue built for both intimacy and scale",
        text: "Most Nikah gatherings use the hall, the lawn, or both, and we confirm the right space for your guest count in your quote. Families who want the property entirely to themselves can book the full estate.",
      },
      {
        title: "In-house catering from our halal in-house kitchen",
        text: "Food is central to any Nikah gathering. Our culinary team prepares traditional and continental menus in our own halal in-house kitchen, with tasting sessions available before you finalize your menu.",
      },
      {
        title: "Dedicated event coordination",
        text: "A single point of contact manages your booking — from décor and seating to sound system checks for the Nikah khutbah (sermon) and vow exchange.",
      },
      {
        title: "Flexible spaces for every part of the day",
        text: "Many families host the Nikah, a separate Walima or reception, and a Mehndi or Baraat, all within the same property — saving on logistics and guest travel.",
      },
      {
        title: "Ample parking and guest accommodation",
        text: "Out-of-town guests can stay on-site, and valet parking keeps arrivals smooth even for larger gatherings.",
      },
    ],
    venues: [
      {
        name: "Grand Banquet Hall",
        description:
          "Our largest indoor space, suited for Nikah ceremonies combined with a reception dinner. Climate-controlled, with a raised stage area for the couple and adjustable lighting for both the religious ceremony and the celebratory portion of the evening.",
      },
      {
        name: "Garden Lawn",
        description:
          "For families who prefer an open-air Nikah under string lights or daytime shade, our landscaped lawn offers a scenic backdrop with the flexibility to add a marquee for weather protection.",
      },
      {
        name: "Private Hall (Intimate Nikah)",
        description:
          "For smaller Nikah ceremonies — close family, a handful of witnesses, and simple refreshments — this space offers a quieter, more personal setting without the cost of a full banquet hall booking.",
      },
    ],
    venueGuide: [
      {
        heading: "Your Nikah Ceremony in Murree, Planned with Care",
        paragraphs: [
          "A Nikah ceremony is, above all, a moment of faith. Our team prepares a calm, dignified setting for the Qazi, the witnesses, and your closest family, with seating, sound, and lighting arranged so every word of the khutbah is heard. For couples who want a small venue for Nikah with only immediate family, the Private Hall offers a quiet, personal space, while larger gatherings can use the hall and the lawn together.",
          "As a wedding venue with its own halal in-house kitchen, we understand what Muslim wedding venues need to get right: respect for prayer times, separate seating for men and women where families request it, and menus every guest can trust.",
        ],
      },
      {
        heading: "A Wedding Venue in Murree Shaped Around Your Family",
        paragraphs: [
          "Rather than a conventional shadi hall in Murree, Himalaya Villas and Resort is a hillside estate in Bhurban where your guests can celebrate and stay on the same property. Families notice the setting first: pine forest, mountain views, and 22 rooms a short walk from the hall. Families who want every room for their own guests can book the full estate, all 22 rooms, for their dates.",
          "You get a hillside villa setting and an in-house team for catering, décor and guest coordination, without the stiffness of a city ballroom. Compared with most luxury wedding venues, guests here also have somewhere to stay: our luxury wedding villas sit steps from the lawn and hall, so elders and out-of-town relatives never have to travel between functions.",
        ],
      },
      {
        heading: "Outdoor Ceremonies Among the Pines",
        paragraphs: [
          "For couples who prefer nature wedding venues over hotel banquet rooms, the estate offers landscaped lawns framed by pine forest and the surrounding hills. An outdoor wedding here feels unhurried — a Nikah in the afternoon light, followed by dinner under string lights as the valley cools.",
          "Unlike many outdoor wedding venues, we plan every open-air event with a covered indoor backup, which matters in the Murree hills. That planning is why the estate is regularly shortlisted among the most scenic outdoor wedding places near Islamabad, and why our Garden Lawn has become a lawn wedding venue Murree couples book well in advance.",
          "With uninterrupted ridge views from the stage, it is a wedding venue with mountain view Pakistan families talk about long after the last guest has left — and a rare outdoor wedding venue Pakistan couples can pair with on-site accommodation.",
        ],
      },
      {
        heading: "Why Families Choose the Hills for Their Wedding",
        paragraphs: [
          "For a destination wedding Murree offers something the city cannot: cool evenings, a calm hillside estate, and a backdrop no décor team can recreate. Few places capture the charm of a hill station wedding Pakistan-style quite like Bhurban, and for couples comparing destination wedding Pakistan options, the short drive from Islamabad keeps travel easy for every generation.",
          "It is one of the best-loved settings for a mountain wedding Pakistan has to offer, and one of the most romantic wedding venues in the region for an evening Nikah. Unlike a typical resort wedding Murree hotels arrange around a busy lobby, your family stays in its own villas, or can book the full estate — a private villa wedding Murree visitors rarely get to experience, and one of the few truly private wedding venues in the hills.",
        ],
      },
      {
        heading: "One Estate for the Whole Wedding Week",
        paragraphs: [
          "If you are looking for a Murree resort for wedding functions spread across several days, the same property can host your Dholki, Mehndi, Nikah, Baraat, and Walima. The lawn doubles as a mehndi venue Murree families love for its colour and open space, while the Private Hall suits couples comparing small wedding venues for an intimate Nikah with close family.",
        ],
      },
      {
        heading: "Built Around Every Wedding Tradition",
        paragraphs: [
          "A Pakistani wedding rarely fits into a single evening, and our spaces are planned with that in mind. Compared with most Pakistani wedding venues, the estate lets you keep the Nikah, the Mehndi, and the reception in one place, with guest rooms on site. It has become a Nikah venue Murree families recommend to one another, and a natural choice for a valima venue Murree guests can reach easily from Islamabad and Rawalpindi.",
          "Increasingly, we are the venue Nikah couples from the twin cities choose when they want the ceremony and the celebration to feel unhurried, personal, and free of the rush of a city banquet hall.",
          [
            "Couples planning a ring ceremony before the wedding can also explore our ",
            { link: "engagement ceremony venue in Bhurban", href: "/events/engagement-ceremonies" },
            " for an elegant family celebration with indoor and outdoor event options.",
          ],
        ],
      },
      {
        heading: "Reception Spaces for Every Guest List",
        paragraphs: [
          "Whether you are comparing wedding reception venues or looking for wedding and reception venues that can manage both events on the same day, the Grand Banquet Hall and Garden Lawn are designed to work together. Among wedding ceremony and reception venues in the region, few let you move from a lawn Nikah to an indoor dinner without guests ever leaving the property.",
          "The Private Hall also serves as a dedicated Nikah event space for smaller gatherings, so the vows can take place in calm surroundings before guests join the wider celebration. If you simply need a Nikah venue with flexible layouts, our coordinator will recommend the combination that suits your numbers.",
        ],
      },
    ],
    timeline: [
      {
        phase: "3–6 Months Before",
        items: [
          "Confirm your date and guest count, book your hall, and finalize the catering menu through a tasting session.",
        ],
      },
      {
        phase: "1–2 Months Before",
        items: [
          "Finalize décor, confirm the Nazim/Imam or Qazi who will conduct the Nikah, and share your seating plan with our coordinator.",
        ],
      },
      {
        phase: "1 Week Before",
        items: ["Final headcount, menu confirmation, and a walkthrough of the venue with your event coordinator."],
      },
      {
        phase: "On the Day",
        items: [
          "Our team handles setup, guest flow, and sound checks so your family can focus on the ceremony itself.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can we hold a Nikah in the hills near Islamabad?",
        answer:
          "Himalaya Villas and Resort in Bhurban, Murree is about 1 hour 20 minutes by road from Islamabad. Nikah ceremonies and receptions use the hall, the lawn or the Private Hall.",
      },
      {
        question: "How many guests can a Nikah at Himalaya Villas have?",
        answer:
          "We confirm the right space for your guest count in your quote. Up to 60 to 70 guests can also stay overnight across 22 rooms.",
      },
      {
        question: "Is the food halal?",
        answer:
          "Yes. All catering is prepared in our halal in-house kitchen, with traditional South Asian and continental menus.",
      },
      {
        question: "Can family stay overnight after the Nikah?",
        answer:
          "Yes. Rooms start from PKR 16,000 per night with breakfast for two, whole villas from PKR 70,000, and the full estate is PKR 229,000 per night.",
      },
      {
        question: "Can we book the whole estate for our wedding?",
        answer:
          "Yes. The full estate, all 22 rooms, can be booked for PKR 229,000 per night, so only your guests stay on the property.",
      },
      {
        question: "How much does a Nikah at Himalaya Villas cost?",
        answer:
          "Each event is quoted on date, guest count, menu and décor. Send your details on WhatsApp to +92 304 567 9000 for a written quote.",
      },
      {
        question: "Can we hold the Nikah and the Walima here on the same day?",
        answer:
          "Yes. Many families hold the Nikah and the Walima here on the same day or on consecutive days, with guests staying in the rooms in between. Tell us the order of events when you enquire and we will plan the timings around it.",
      },
    ],
  },
  "mehndi": {
    title: "Mehndi",
    description: "Colorful mehndi celebrations with music, dance, and floral stage design.",
    longDescription: "Celebrate the joyous tradition of Mehndi with vibrant colors, lively music, and energetic dance performances. Our Mehndi celebrations are designed to create unforgettable memories with beautiful floral stage designs and festive atmosphere.",
    features: [
      "Colorful floral stage with traditional Mehndi theme",
      "Live DJ and dhol players for energetic atmosphere",
      "Professional mehndi artists available",
      "Traditional decor with modern lighting",
      "Catering with festive menu options",
      "Dedicated event management team"
    ],
    image: "/assets/mehndi-hero-1.png",
    category: "Weddings & Ceremonies",
    faqs: [
      {
        question: "How long does a typical Mehndi ceremony last?",
        answer: "Our Mehndi ceremonies typically last 4-6 hours, including setup, main ceremony, and celebration time. We can adjust the duration based on your preferences and guest count."
      },
      {
        question: "Do you provide mehndi artists or do we bring our own?",
        answer: "We can provide professional mehndi artists with various design styles, or you're welcome to bring your preferred artists. Our team will ensure proper setup and coordination either way."
      },
      {
        question: "What kind of music and entertainment is included?",
        answer: "Our package includes a DJ system, traditional dhol players, and a curated playlist of mehndi songs. We can also arrange for live performances or special entertainment based on your preferences."
      },
      {
        question: "Can you accommodate both indoor and outdoor mehndi setups?",
        answer: "Yes, we offer both indoor and outdoor mehndi setups with proper weather protection for outdoor events. Our team will ensure the venue is beautifully decorated regardless of the chosen setup."
      }
    ]
  },
  "baraat": {
    title: "Baraat",
    description: "Grand baraat entry and reception-style setup with premium event flow.",
    longDescription: "Make a grand entrance with our spectacular Baraat celebrations. From the majestic entry to the elegant reception, we create a seamless flow that honors tradition while providing luxury hospitality.",
    features: [
      "Grand baraat entry pathway with floral decor",
      "Premium reception setup with stage lighting",
      "Traditional dhol and band performers",
      "Luxury seating arrangements for guests",
      "Professional photography coverage",
      "Coordinated event timing and management"
    ],
    image: "/assets/barat-hero-1.png",
    category: "Weddings & Ceremonies",
    faqs: [
      {
        question: "What does the Baraat entry setup include?",
        answer: "Our Baraat package includes a decorated entry pathway with traditional floral arches, horse-drawn carriage or luxury vehicle option, dhol players, and coordinated entry music for a grand arrival."
      },
      {
        question: "How do you coordinate the Baraat timing with the wedding schedule?",
        answer: "Our event coordinators work closely with your wedding planner to ensure perfect timing. We coordinate with all vendors and manage the Baraat entry to align seamlessly with your ceremony schedule."
      },
      {
        question: "What safety measures are in place for the Baraat procession?",
        answer: "We provide security personnel, crowd management, and clear pathways for safe Baraat entry. Our team ensures all safety protocols are followed while maintaining the celebratory atmosphere."
      },
      {
        question: "Can you customize the Baraat theme and decorations?",
        answer: "Absolutely! We offer customizable themes ranging from traditional to contemporary styles. Our design team works with you to create the perfect Baraat aesthetic that matches your wedding vision."
      }
    ]
  },
  "dholki-bridal-shower": {
    title: "Dholki & Bridal Shower",
    description: "Intimate pre-wedding celebrations tailored to your family style.",
    longDescription: "Create cherished memories with intimate Dholki and Bridal Shower celebrations. We design personalized experiences that reflect your family's unique style and traditions.",
    features: [
      "Intimate venue setup with personalized decor",
      "Traditional dholki instruments and music",
      "Bridal shower themes and activities",
      "Custom catering for family preferences",
      "Professional event coordination",
      "Photography and videography services"
    ],
    image: "/assets/dholki-hero-1.jpg",
    category: "Weddings & Ceremonies",
    faqs: [
      {
        question: "What is the difference between Dholki and Bridal Shower?",
        answer: "Dholki is a traditional pre-wedding celebration with music and dancing, while Bridal Shower is a more modern gift-giving ceremony. We can combine both traditions or celebrate them separately based on your preference."
      },
      {
        question: "How many guests can attend these intimate celebrations?",
        answer: "Our intimate venues can accommodate 20-50 guests for Dholki and Bridal Shower events. We offer both indoor and outdoor options depending on the season and your preference."
      },
      {
        question: "Do you provide decorations and themes for these events?",
        answer: "Yes, we offer full decoration services with themes ranging from traditional Pakistani to modern contemporary styles. Our team creates beautiful, personalized setups for each celebration."
      },
      {
        question: "What catering options are available for these events?",
        answer: "We provide customized catering menus including traditional sweets, savory snacks, and full meal options. Our culinary team can accommodate dietary restrictions and cultural preferences."
      }
    ]
  },
"valima-wedding-dinner": {
  title: "Walima (Valima) Wedding in Murree",
  h1: "Walima (Valima) Venue in Bhurban, Murree",
  description:
    "Walima wedding in Murree with a view: mountain venue, indoor & outdoor setups, villa accommodation and custom packages. Check dates & get a quote.",
  metaTitle: "Walima (Valima) Venue in Murree, Bhurban | Himalaya Villas",
  titleTag: "Walima (Valima) Venue in Murree, Bhurban | Himalaya Villas",
  metaDescription:
    "Walima (Valima) venue in Bhurban, Murree, 1 hr 20 min from Islamabad. Indoor hall or lawn, Pakistani wedding dinner and 22 rooms for family to stay.",
  longDescription:
    "A Walima is the wedding reception hosted by the groom's family. It is a time to thank relatives and friends and to celebrate the marriage over a shared meal. Most families in Pakistan hold it at a banquet hall in the city. A growing number now choose the mountains instead, for the cool air, the pine forest and photographs no hall can match. At Himalaya Villas and Resort, we host Walima and Valima weddings in the Murree Hills as a full-stay event. Your family, your guests and your celebration come together on one property, with villa rooms for the families, and families who want every room for their own guests can book the full estate, all 22 rooms.",
  // Rendered under "About This Experience" (longDescription is the fallback when there is no intro).
  intro: [
    "A Walima is the wedding reception hosted by the groom's family. It is a time to thank relatives and friends and to celebrate the marriage over a shared meal. Most families in Pakistan hold it at a banquet hall in the city. A growing number now choose the mountains instead, for the cool air, the pine forest and photographs no hall can match. At Himalaya Villas and Resort, we host Walima and Valima weddings in the Murree Hills as a full-stay event. Your family, your guests and your celebration come together on one property, with villa rooms for the families, and families who want every room for their own guests can book the full estate, all 22 rooms.",
    "Couples planning their pre-wedding celebrations can also explore our engagement ceremony venue in Bhurban for ring ceremonies, family gatherings and elegant indoor or outdoor setups.",
  ],
  introLinks: [{ paragraph: 1, text: "engagement ceremony venue in Bhurban", href: "/events/engagement-ceremonies" }],
  features: [
    "The full estate, all 22 rooms, can be booked for PKR 229,000 a night",
    "Indoor hall and mountain-view lawn, with an indoor backup for outdoor plans",
    "Pakistani wedding dinner (karahi, biryani, BBQ, desserts) set in your quote",
    "Stage, seating and basic décor, with upgrades or your own approved decorator",
    "Villa rooms on the property for the families and close guests",
    "One event coordinator from first enquiry to the last guest leaving"
  ],
  image: "/assets/valima-hero-1.jpg",
  galleryHeading: "Walima at Himalaya Villas",
  galleryImages: ["/assets/valima-hero-2.jpg", "/assets/nikah-buffet.png", "/assets/nikah-aerial-lawn.png"],
  landing: {
    eventLabel: "Walima / Valima reception",
    kicker: "Walima Venue · Bhurban, Murree",
    openingAnswer:
      "Himalaya Villas and Resort hosts Walima (Valima) dinners in Bhurban, Murree, about 1 hour 20 minutes from Islamabad. Families use the indoor hall or the mountain-view lawn, with a Pakistani wedding dinner from the halal in-house kitchen, and 22 rooms on the property let relatives stay the night. Each Walima is quoted on date, guest count and menu.",
    heroPoints: [
      "Full estate bookable: all 22 rooms, PKR 229,000 a night",
      "Indoor hall and mountain-view lawn",
      "Pakistani wedding menu, quoted for your guests",
      "Villas on site, so no late drive down the hill"
    ],
    formKey: "valima",
    formHeading: "Check Your Walima Date",
    formSubheading: "Tell us your date and guest count. Our events team replies with availability and a quote, usually the same day.",
    facts: [
      { value: "Full estate", label: "bookable for your family" },
      { value: "Indoor or lawn", label: "matched to your guest count" },
      { value: "22 rooms", label: "for the families to stay" },
      { value: "~1 hr 20 min", label: "by road from Islamabad" }
    ],
    highlightsKicker: "Why families choose us",
    highlightsHeading: "A Walima that feels like a family occasion, not a hall booking",
    highlights: [
      { title: "The full estate, if you want it", text: "Multiple groups and families can stay at the same time. If you want every room for your own guests, the full estate (all 22 rooms) can be booked for PKR 229,000 a night." },
      { title: "The mountains do the decorating", text: "Pine forest and open sky give you a backdrop no banquet hall can match, so the stage needs less styling to look beautiful on camera." },
      { title: "A proper Pakistani wedding dinner", text: "Karahi, biryani, BBQ and desserts, set for your guest count in the quote, with live stations and heated service for cool mountain evenings." },
      { title: "Family stays on the property", text: "Villa rooms mean the families can get ready on site, elderly relatives can rest before the reception, and nobody drives the hill road at night." },
      { title: "An indoor plan for every outdoor plan", text: "Mountain weather changes quickly. Every lawn Walima is planned with an indoor or covered backup, and a weather decision deadline agreed with you." },
      { title: "One coordinator, start to finish", text: "A single point of contact handles the menu, seating, décor, rooms and arrival timing, so the family can be hosts rather than managers." }
    ]
  },
  category: "Weddings & Ceremonies",
  capacity: "Matched to your guest count. Multiple groups and families can stay at the same time. The indoor and lawn limit is confirmed with the date.",
  location: "Himalaya Villas and Resort, near Bhurban, Murree Hills",
  priceFrom: "Quoted for the event. There is no catalogue price.",
  sections: [
    {
      heading: "Why Choose Murree for a Walima",
      paragraphs: [
        "Murree suits Walima receptions for practical reasons as well as scenic ones.",
        "Travel is manageable. Murree is roughly 60 to 70 km from Islamabad, and the drive typically takes about 1 hour 20 minutes depending on traffic and the route. Guests from Islamabad and Rawalpindi can arrive for the afternoon or evening and return the same night, or stay over.",
        "The setting does the decorating. Pine forest and mountain views mean the venue needs less styling to look good on camera.",
        "The climate is cooler. Summer Walimas are much more comfortable here than in the plains, which matters for elderly guests and for guests in formal clothes.",
        "It works as a family trip. Many families turn the Walima into a two-day gathering, with arrival and settling in one day and the reception the next."
      ]
    },
    {
      heading: "Our Walima Venue",
      paragraphs: [
        "Himalaya Villas is a villa estate at Mohra Iswal near Kashmiri Bazar, Bhurban, about 60 km from Islamabad."
      ],
      bullets: [
        "A wedding setting surrounded by pine forest and mountain views",
        "Villa accommodation for the families and close guests",
        "Indoor and outdoor arrangements for a Walima",
        "In-house support for catering, décor and guest coordination"
      ]
    },
    {
      heading: "Indoor or Outdoor Walima: How to Decide",
      paragraphs: [
        "This is the question most families ask first. The right answer depends on your guest count, the month and your priorities."
      ],
      bullets: [
        "Outdoor Walima with mountain views: an outdoor setup gives you open sky, forest backdrops and the best natural light for photographs. It works best from April to September, outside the heavier July and August rain. Mountain weather changes quickly, so an outdoor reception needs an indoor backup.",
        "Indoor Walima: an indoor arrangement gives you control over heat, sound, lighting and stage design. It is the better choice for winter, for rainy weeks and for families who want a more formal look.",
        "Combined setup: many families use both. Guests are received and photographed outside, then dinner is served indoors if the temperature drops after sunset. Ask us about this when you enquire, because the flow of the evening affects how we lay out the space."
      ]
    },
    {
      heading: "Walima Packages and What They Include",
      paragraphs: [
        "Package details vary with your guest count, dates and menu, so we quote for each event. A Walima package at Himalaya Villas may include:"
      ],
      bullets: [
        "Venue hire for the reception",
        "Wedding dinner catering",
        "Stage and basic décor setup",
        "Accommodation for the family",
        "Guest coordination on the day"
      ]
    },
    {
      heading: "Catering and Wedding Dinner",
      paragraphs: [
        "Food is the centre of a Walima. The quote sets a Pakistani wedding menu, such as karahi, biryani, BBQ and dessert, once the guest count is known.",
        "Live BBQ and outdoor food stations work particularly well in the mountains, since guests tend to stay outside longer.",
        "Two practical points from hosting mountain events:"
      ],
      bullets: [
        "Plan for cold food risk. Buffet food cools quickly in the open air, so service style and heating equipment matter.",
        "Confirm your menu early. Deliveries to hill areas take longer, especially in bad weather or peak tourist season."
      ]
    },
    {
      heading: "Décor and Stage Arrangements",
      paragraphs: [
        "A Walima stage in Murree does not need heavy styling. The backdrop already does much of the work, and the most effective setups tend to be simple: fresh flowers, soft lighting and seating that faces the view.",
        "You may bring an approved décor vendor, or ask the events team to arrange the setup."
      ]
    },
    {
      heading: "Accommodation for Family and Guests",
      paragraphs: [
        "Villa accommodation is a major advantage for a destination Walima. Instead of driving guests back down the hill late at night, the family can stay on the property.",
        "This helps in three ways. The bride and groom's families can prepare without travelling, elderly relatives can rest before the event, and everyone avoids night driving on mountain roads."
      ]
    },
    {
      heading: "Photography and Video",
      paragraphs: [
        "Mountain light is at its best in the early morning and the hour before sunset. If your ceremony schedule allows, book couple portraits around those times.",
        "You are welcome to bring your own photographer. Share the location with them in advance, since low light under the pines can change the equipment they need, and ask our coordinator about the best spots on the estate for couple and family portraits."
      ]
    },
    {
      heading: "Planning Around Murree's Weather",
      paragraphs: [
        "Weather is the main planning risk for any mountain wedding, so it deserves honest treatment."
      ],
      table: {
        headers: ["Season", "Conditions", "Planning Note"],
        rows: [
          [
            "Summer (May – September)",
            "Mild days, cool evenings",
            "The monsoon, usually July and August, brings heavy rain, so an outdoor event needs a confirmed indoor or covered alternative."
          ],
          [
            "Autumn (October – November)",
            "Clear, pleasant, popular for photography",
            "Evenings get cold, so plan for heating."
          ],
          [
            "Winter (December – February)",
            "Cold, with a real chance of snow",
            "Snow is beautiful, but it can affect road access. Hold winter Walimas indoors, and advise guests to travel earlier in the day."
          ],
          [
            "Spring (March – April)",
            "Variable weather",
            "Keep a backup plan."
          ]
        ]
      },
      paragraphsAfter: [
        "Whatever the season, we recommend setting a weather decision deadline with us, for example 48 hours before the event, when you choose indoor or outdoor."
      ]
    },
    {
      heading: "How to Book Your Walima",
      paragraphs: [
        "Follow these steps to secure your date and finalise the details:"
      ],
      bullets: [
        "Send an enquiry with your preferred date, guest count and indoor or outdoor preference.",
        "Visit the property if you can. Seeing the space is the fastest way to decide.",
        "Receive your quote covering venue, food, accommodation and extras.",
        "Confirm the date once the quote, booking amount and cancellation terms are agreed.",
        "Finalise details including menu, seating, décor and arrival timing."
      ]
    }
  ],
  cta: {
    heading: "Plan Your Walima in the Murree Hills",
    body:
      "A Walima works best when the setting supports the celebration instead of competing with it. If you would like to see the property, check dates or discuss a package, contact the Himalaya Villas and Resort team, and we will help you plan around your guest list, season and budget.",
    whatsapp: "+92 304 567 9000"
  },
  faqs: [
    {
      question: "What makes a Walima at Himalaya Villas different from a city banquet hall?",
      answer:
        "Rooms are booked individually, so other guests may be staying at the same time; families who want every room can book the full estate, all 22 rooms. You get a mountain and pine-forest backdrop, indoor and lawn options, and villa rooms so the families can stay on the property instead of driving back at night."
    },
    {
      question: "Can we hold the Nikah and the Walima at the same venue?",
      answer:
        "Yes. Many families hold the Nikah and the Walima here on the same day or on consecutive days, with guests staying in the villas in between. Tell us the order of events when you enquire and the coordinator will plan the room changes and timings around it."
    },
    {
      question: "How many guests can you host for a Walima?",
      answer:
        "The space is matched to your guest count. The indoor and lawn limit for your date is confirmed in the quote."
    },
    {
      question: "Can we hold the Walima outdoors?",
      answer:
        "Yes, in suitable weather. We recommend always having an indoor or covered backup, since mountain weather can change within hours."
    },
    {
      question: "What food is served at a Walima?",
      answer:
        "The menu is set in your quote once the guest count is known, usually a Pakistani wedding dinner such as karahi, biryani, BBQ and desserts. Live BBQ stations work well in the mountains, and buffet service is planned with heating so food stays warm in the evening air. Tell us about any dietary needs when you enquire."
    },
    {
      question: "How much does a Walima at Himalaya Villas cost?",
      answer:
        "There is no fixed package price. The quote depends on your date, guest count, menu, décor and how many villa rooms the families need. Send your date and numbers through the form or on WhatsApp and we will reply with availability and a written quote."
    },
    {
      question: "Is accommodation available for the families?",
      answer:
        "Yes. The estate has 22 rooms across 3 villas and 4 apartments, for about 60 to 70 overnight guests. How many guests can stay depends on which rooms and villas are booked with the event."
    },
    {
      question: "How far is Himalaya Villas and Resort from Islamabad?",
      answer:
        "Himalaya Villas and Resort is in Bhurban, Murree, about 1 hour 20 minutes by road from Islamabad. In winter, ask guests to travel earlier in the day, because snow can slow the road."
    },
    {
      question: "How far in advance should we book?",
      answer:
        "We recommend booking as early as possible for summer weekends and public holidays."
    }
  ]
},
  "engagement-ceremonies": {
    title: "Engagement Ceremony Venue in Bhurban, Murree | Himalaya Villas",
    h1: "Engagement Ceremony Venue at Himalaya Villas",
    description: "Ring ceremony with floral stage, lights, and guest hospitality.",
    longDescription: "Host your engagement ceremony at Himalaya Villas, Bhurban. Private hall & lawn, on-site villas, custom decor & catering. Get a quote on WhatsApp today.",
    features: [
      "Private indoor hall and outdoor lawn space",
      "On-site villa accommodation for guests",
      "Dedicated event coordination team",
      "Custom decor, catering, and photography options"
    ],
    image: "/assets/engagement-hero-1.jpg",
    category: "Weddings & Ceremonies",
    intro: [
      "Himalaya Villas and Resort is a premier engagement ceremony venue in Bhurban, Murree, offering families a private, scenic, and fully managed setting for their ring ceremony. Surrounded by cedar forests and panoramic Himalayan views, our estate creates a beautiful and peaceful atmosphere for celebrating this special family occasion. Whether you are planning an intimate gathering or a larger celebration, our elegant halls, spacious villas, and outdoor spaces offer the kind of flexibility few engagement party venues can match, with options for different guest counts and event styles.",
      "We make your engagement celebration easy with support for venue setup, seating, decor, accommodation, and event management. Choose a hall or villa based on your guest count, space, and budget. With scenic mountain views, comfortable facilities, and professional service, Himalaya Villas and Resort is an ideal setting for a memorable ring ceremony in Bhurban, Murree.",
      "What you get with an engagement ceremony at Himalaya Villas:",
    ],
    introLinks: [
      {
        paragraph: 1,
        text: "Himalaya Villas and Resort",
        href: "/",
      },
    ],
    sections: [
      {
        heading: "Engagement Ceremony Hall and Villa Booking",
        paragraphs: [
          "Unlike most engagement halls, your booking here isn't limited to the hall alone—it's a complete experience that includes accommodation for your family and guests. We offer combined bookings where the ceremony hall or lawn is reserved alongside private villas, so out-of-town guests don't need to arrange separate hotels.",
          "This is especially useful for families hosting guests travelling from Islamabad, Rawalpindi, Lahore, or further. Guests can rest, get ready, and freshen up in a private villa just steps from the ceremony venue.",
        ],
        bullets: [
          "Book the hall/lawn and villas together as one package.",
          "Or reserve them separately based on your guest list and budget.",
          "Our team helps match the right villa combination to your hall booking.",
        ],
      },
      {
        heading: "Engagement Venue Capacity and Guest Seating",
        paragraphs: [
          "We host engagement ceremonies across a range of sizes—from close-family gatherings to larger celebrations. Based on how we structure similar events at the property, group bookings generally fall into these ranges:",
        ],
        table: {
          headers: ["Gathering Size", "Approx. Guest Count", "Suggested Setup"],
          rows: [
            ["Intimate", "Up to 50 guests", "Indoor hall only"],
            ["Mid-size", "50–100 guests", "Hall + partial lawn use"],
            ["Large", "100+ guests", "Hall + full outdoor lawn"],
          ],
        },
        bullets: [
          "Seating can be arranged in rounds, long family-style tables, or a mix of both.",
          "For larger events, we separate close-family seating near the stage from general guest seating.",
          "Exact hall/lawn capacity is confirmed during your venue visit, based on the current layout and season.",
        ],
      },
      {
        heading: "Engagement Hall Size and Seating Arrangements",
        paragraphs: [
          "Our hall works equally well as a banquet hall for engagement dinners or a relaxed space for a smaller ring ceremony, with an open floor plan that can be reconfigured for different ceremony styles:",
        ],
        bullets: [
          "Stage-facing rows—traditional layout with a center aisle for the ring-exchange walk-in",
          "Banquet-style rounds—better for larger guest lists with dining included",
          "Lounge-style seating—a relaxed setup for smaller, informal gatherings",
        ],
        paragraphsAfter: [
          "A stage area is set up at one end of the hall, with enough space for a small dance floor if your ceremony includes performances or a dholki segment. We recommend a site visit before finalizing seating, since the right layout often depends on whether you're planning speeches, performances, or simply a stage photo session.",
        ],
      },
      {
        heading: "Engagement Ceremony Decoration and Stage Setup",
        paragraphs: [
          "A well-designed stage sets the tone for the ceremony. Our decoration team specializes in:",
        ],
        bullets: [
          "Floral or greenery backdrop stages",
          "Matching sofa/chair seating for the couple",
          "Aisle decor for formal ring-exchange walk-ins",
          "Ambient lighting suited for both daytime and evening ceremonies",
        ],
        paragraphsAfter: [
          "Color themes can be customized—from classic red and gold to pastel and modern white-and-greenery looks—to match your outfits or family preferences.",
        ],
      },
      {
        heading: "Engagement Ceremony Catering and Dining Options",
        paragraphs: [
          "Our in-house catering team offers customizable menus covering:",
        ],
        bullets: [
          "Traditional Pakistani dishes",
          "BBQ and live cooking stations",
          "Continental options",
          "Dessert and dessert-table setups",
        ],
        paragraphsAfter: [
          "You can choose plated dinner service, buffet-style setup, or live counters depending on guest count and formality. Our staff manages timing so food is served after the ring exchange and photo session, keeping the celebration flowing smoothly.",
        ],
      },
      {
        heading: "Private Villas for Engagement Ceremony Guests",
        paragraphs: [
          "Beyond the ceremony itself, our villas give guests a proper retreat rather than a standard hotel room—useful for families needing space for hair, makeup, and outfit changes before the event.",
        ],
        bullets: [
          "Complete villa options (4–5 bedrooms) work well as a \"getting-ready base\" for the bride's or groom's side.",
          "Smaller executive rooms suit individual guest families.",
          "Booking villas alongside your hall means zero travel time between getting ready and the ceremony.",
        ],
      },
      {
        heading: "Engagement Ceremony Facilities and Amenities",
        paragraphs: [
          "Practical amenities included for hosting your ceremony:",
        ],
        bullets: [
          "On-site parking",
          "Backup power",
          "Sound and lighting equipment",
          "Dedicated event coordination team",
          "Guest washroom facilities",
        ],
        paragraphsAfter: [
          "We also support external vendors—photographers, mehndi artists, or a specific decorator—while our team coordinates timing so everything runs on schedule.",
        ],
      },
      {
        heading: "Indoor and Outdoor Engagement Ceremony Spaces",
        paragraphs: [
          "Choose based on the season and the atmosphere you want:",
        ],
        table: {
          headers: ["Space", "Best For", "Notes"],
          rows: [
            ["Outdoor lawn", "Daytime/early-evening ceremonies", "Pine forest and mountain backdrop, great for photos"],
            ["Indoor hall", "Colder months, unpredictable weather", "Large windows with hillside views"],
            ["Hybrid (both)", "Full-day celebrations", "Outdoor stage/photos + indoor seating and dining"],
          ],
        },
      },
      {
        heading: "Engagement Ceremony Packages for Different Group Sizes",
        paragraphs: [
          "We structure packages around three general guest tiers:",
        ],
        bullets: [
          "Intimate (up to 50 guests): single villa + compact hall setup",
          "Mid-size (50–100 guests): hall + partial lawn, multiple rooms",
          "Large (100+ guests): full hall + lawn, multiple villas for guest accommodation",
        ],
        paragraphsAfter: [
          "Our events team recommends the right tier once you share your expected guest count.",
        ],
      },
      {
        heading: "Why Choose Himalaya Villas for Your Engagement Ceremony?",
        paragraphs: [
          "Compared with most engagement venues in the region, Himalaya Villas offers a scenic setting, indoor/outdoor spaces, and on-site villas—all in one property in Bhurban, Murree. Our experience hosting nikah, wedding, mehndi, and engagement ceremonies means we handle every detail smoothly, backed by transparent pricing and custom packages.",
          "Contact us via WhatsApp or the inquiry form for availability and a quote.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is villa accommodation included in the package?",
        answer: "No, it's booked separately from PKR 16,000/night. You can bundle it with your hall booking or book only the venue."
      },
      {
        question: "How early should I book?",
        answer: "At least a few weeks ahead, especially for weekend dates in peak wedding season."
      },
      {
        question: "Can the ceremony be held outdoors?",
        answer: "Yes—an outdoor lawn, an indoor hall, or a hybrid of both, depending on season and weather."
      },
      {
        question: "Are outside vendors allowed?",
        answer: "Yes, including photographers, mehndi artists, and decorators. Our team coordinates timing with them."
      },
      {
        question: "What's the maximum guest capacity?",
        answer: "From intimate gatherings of 50 up to 100+ guests, using the hall alone or combined with the lawn."
      }
    ]
  },
  "sufi-qawwali-evenings": {
    title: "Sufi & Qawwali Evenings",
    description: "Live spiritual music nights with warm traditional atmosphere.",
    longDescription: "Immerse yourself in the spiritual ambiance of Sufi and Qawwali evenings. Experience soul-stirring performances in the serene mountain setting of Himalaya Villas.",
    features: [
      "Live Sufi and Qawwali performers",
      "Traditional seating arrangements",
      "Spiritual decor with candles and flowers",
      "Refreshments and traditional sweets",
      "Professional sound system",
      "Atmospheric lighting"
    ],
    image: "/assets/qawwali.jpg",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "What time do Sufi evenings typically start?",
        answer: "Our Sufi evenings usually start at 8:00 PM and continue until midnight. The timing can be adjusted based on your preferences and the specific performers scheduled."
      },
      {
        question: "Are the Sufi performances suitable for all ages?",
        answer: "Yes, our Sufi and Qawwali evenings are family-friendly events. The spiritual music and poetry are appropriate for all age groups and create a peaceful, contemplative atmosphere."
      },
      {
        question: "Can we request specific Sufi songs or poets?",
        answer: "While we have a curated selection of traditional Sufi poetry and music, we can accommodate specific requests if made in advance. Our team will work with you to personalize the experience."
      },
      {
        question: "What refreshments are served during Sufi evenings?",
        answer: "We serve traditional Pakistani refreshments including tea, samosas, and sweets. The menu is designed to complement the spiritual atmosphere without being disruptive."
      }
    ]
  },
  "private-musical-concerts": {
    title: "Private Musical Concerts",
    description: "Exclusive classical and acoustic performances for private guests.",
    longDescription: "Enjoy exclusive musical performances in an intimate setting. Our private concerts feature talented artists performing classical and acoustic music for discerning audiences.",
    features: [
      "Professional musicians and performers",
      "Acoustic setup for optimal sound quality",
      "Intimate venue arrangement",
      "Premium seating for guests",
      "Catering services available",
      "Technical support and equipment",
      "A live band can be arranged as part of the same private concert"
    ],
    image: "/assets/concert1.webp",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "How many guests can attend private concerts?",
        answer: "Our intimate concert venue can accommodate 20-50 guests for private performances. This ensures an exclusive and personalized experience for all attendees."
      },
      {
        question: "Can we choose the type of music and performers?",
        answer: "Yes, we work with you to select the perfect performers and music style for your event. From classical to contemporary, we can arrange various musical genres."
      },
      {
        question: "What technical equipment is provided?",
        answer: "We provide professional sound systems, acoustic treatment, and stage equipment. Our technical team ensures optimal sound quality for the intimate setting."
      },
      {
        question: "Are refreshments included in the private concert package?",
        answer: "Yes, our package includes premium catering with customizable menus. From light refreshments to full dinner service, we can accommodate your preferences."
      }
    ]
  },
  "mushaira-poetry-evenings": {
    title: "Mushaira & Poetry Evenings",
    description: "Curated poetry gatherings in peaceful mountain ambiance.",
    longDescription: "Experience the beauty of Urdu poetry in our serene mountain setting. Our Mushaira evenings bring together renowned poets and literature enthusiasts for memorable cultural gatherings.",
    features: [
      "Renowned poets and speakers",
      "Traditional seating arrangement",
      "Poetry recitation setup",
      "Cultural decor elements",
      "Refreshments and tea service",
      "Professional event coordination"
    ],
    image: "/assets/mushira.webp",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "Who are the featured poets at Mushaira evenings?",
        answer: "We feature renowned Urdu poets and emerging literary talents. Our curated selection includes both classical and contemporary poetry styles."
      },
      {
        question: "How long do Mushaira events typically last?",
        answer: "Our Mushaira evenings usually run for 3-4 hours, including multiple poetry sessions, breaks, and networking opportunities."
      },
      {
        question: "Can guests participate by reciting their own poetry?",
        answer: "Yes, we encourage audience participation and have open mic sessions where guests can share their poetry. This creates an interactive and engaging experience."
      },
      {
        question: "What is the dress code for poetry evenings?",
        answer: "The dress code is smart casual. We recommend comfortable yet elegant attire that respects the literary atmosphere of the event."
      }
    ]
  },
  "dj-nights-music-parties": {
    title: "DJ Nights & Music Parties",
    description: "Energetic dance nights with stage lighting and premium sound.",
    longDescription: "Dance the night away with our high-energy DJ parties. Featuring professional DJs, premium sound systems, and spectacular lighting effects for unforgettable celebrations.",
    features: [
      "Professional DJ services",
      "Premium sound system",
      "Dynamic stage lighting",
      "Dance floor setup",
      "Catering and refreshment services",
      "Security and event management"
    ],
    image: "/assets/dj1.jpg",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "What time do DJ parties typically start and end?",
        answer: "Our DJ nights usually start at 9:00 PM and continue until 2:00 AM. The timing can be adjusted based on your event preferences and venue availability."
      },
      {
        question: "Can we request specific music genres or songs?",
        answer: "Absolutely! Our DJs can accommodate specific music requests and create custom playlists. We work with you to curate the perfect music mix for your event."
      },
      {
        question: "What safety measures are in place for late-night events?",
        answer: "We provide professional security staff, well-lit parking areas, and trained staff to ensure guest safety throughout the event."
      },
      {
        question: "Are food and drinks included in the DJ party package?",
        answer: "Yes, our packages include refreshments and catering options. From light snacks to full dinner service, we can customize based on your needs."
      }
    ]
  },
  "live-band-performances": {
    title: "Live Band Performances",
    description: "Modern or fusion live band options for high-energy events.",
    longDescription: "Experience the energy of live band performances with our talented musicians. From modern rock to fusion jazz, we offer diverse musical experiences for every taste.",
    features: [
      "Professional live bands",
      "High-quality sound equipment",
      "Stage setup and lighting",
      "Performance coordination",
      "Guest accommodation options",
      "Catering and refreshment services"
    ],
    image: "/assets/band1.jpg",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "What types of live bands do you offer?",
        answer: "We offer various band types including rock, jazz, fusion, and traditional bands. Our roster includes professional musicians with extensive performance experience."
      },
      {
        question: "How much space is needed for live band performances?",
        answer: "Our venues are designed to accommodate live bands with proper stage setup, sound equipment, and audience space. We can adapt the layout based on band size."
      },
      {
        question: "Can the band perform original songs or only covers?",
        answer: "Our bands can perform both original compositions and popular covers. We discuss your preferences and customize the performance accordingly."
      },
      {
        question: "What technical requirements do bands need?",
        answer: "We provide all necessary technical equipment including sound systems, lighting, and stage setup. Our technical team ensures everything is professionally configured."
      }
    ]
  },
  "cultural-shows-acts": {
    title: "Cultural Shows & Acts",
    description: "Traditional performances to enrich your celebration vibe.",
    longDescription: "Celebrate rich cultural traditions with our curated performances. From folk dances to traditional theater, we bring authentic cultural experiences to your events.",
    features: [
      "Traditional cultural performers",
      "Authentic folk dance shows",
      "Cultural decor and props",
      "Performance coordination",
      "Guest engagement activities",
      "Traditional catering options"
    ],
    image: "/assets/culture1.webp",
    category: "Music, Culture & Entertainment",
    faqs: [
      {
        question: "What types of cultural performances do you offer?",
        answer: "We offer traditional folk dances, theatrical performances, musical acts, and cultural ceremonies representing various Pakistani regional traditions."
      },
      {
        question: "Can performances be customized for specific cultural events?",
        answer: "Yes, we can tailor performances to match specific cultural celebrations, festivals, or themes. Our team works with cultural experts to ensure authenticity."
      },
      {
        question: "How long are cultural show performances?",
        answer: "Performances typically range from 30 minutes to 2 hours depending on the type and complexity of the show. We can schedule multiple performances for longer events."
      },
      {
        question: "Are costumes and props included in cultural shows?",
        answer: "Yes, our cultural performances include authentic costumes, traditional props, and professional performers trained in specific cultural art forms."
      }
    ]
  },
  "corporate-retreat-packages": {
    title: "Corporate Retreat Packages",
    h1: "Corporate Retreat Venue in Bhurban, Murree",
    metaTitle: "Corporate Retreat Venue in Bhurban, Murree | Himalaya Villas",
    titleTag: "Corporate Retreat Venue in Bhurban, Murree | Himalaya Villas",
    metaDescription:
      "Plan corporate retreats in Bhurban, Murree with a conference hall, 22 rooms, catering and team activities. 1 hr 20 min from Islamabad.",
    capacityHeading: "Corporate Retreat Capacity",
    capacity:
      "Himalaya Villas and Resort has 22 rooms across villas and apartments, with overnight accommodation for approximately 60–70 guests. Conference hall capacity varies by seating layout and event setup, so the final meeting capacity is confirmed according to your programme requirements.",
    capacityExtra: {
      heading: "Corporate Retreat Formats",
      paragraphs: [
        "Himalaya Villas and Resort can support different corporate retreat formats depending on your team’s objectives and length of stay.",
      ],
      bullets: [
        "Leadership and executive offsites",
        "Strategic planning retreats",
        "Team-building and company offsites",
        "Multi-day corporate retreats with accommodation",
        "Meeting-focused retreats with meals and outdoor activities",
      ],
    },
    description: "Team offsites with private villas, meeting space, and guided activities in the hills.",
    longDescription: "Private corporate retreats in Bhurban, Murree: villas, a meeting room, all meals and team activities, about 1 hour 20 minutes from Islamabad. Multiple groups and families can stay at the same time. Get a quote.",
    features: [
      "Private villa accommodation for your team",
      "Meeting room with presentation setup",
      "Guided indoor and outdoor team activities",
      "Facilitated strategy and planning sessions",
      "In-house catering for all meals",
      "Bonfires, forest trails, and recreational time",
    ],
    image: "/assets/retreat1.webp",
    category: "Corporate Events",
    galleryHeading: "Retreats at Himalaya Villas",
    galleryImages: ["/assets/retreat2.webp", "/assets/retreat3.webp", "/assets/retreat.jpg"],
    landing: {
      eventLabel: "corporate retreat",
      kicker: "Corporate Retreats · Bhurban, Murree",
      openingAnswer:
        "Himalaya Villas and Resort is a corporate retreat venue in Bhurban, Murree, about 1 hour 20 minutes by road from Islamabad. Teams meet in the conference hall (PKR 30,000 per day), stay in 22 rooms for up to 60 to 70 guests, eat from the in-house kitchen, and use the trails and lawns for team activities.",
      heroText:
        "Take your team out of the office to a hillside estate in the Bhurban pine forest. Rooms, a conference hall, meals and team activities in one booking, about 1 hour 20 minutes from Islamabad.",
      heroPoints: [
        "Conference hall, rooms and meals in one proposal",
        "22 rooms across villas and apartments",
        "Outdoor spaces for team activities and bonfires",
        "About 1 hr 20 min by road from Islamabad",
      ],
      formKey: "corporate-retreat",
      formHeading: "Plan Your Team Retreat",
      formSubheading: "Share your dates and team size. We will send availability and one clear proposal for your team to approve.",
      submitLabel: "Check Availability & Price",
      guestLabel: "Team size",
      guestOptions: ["Up to 15", "15 – 30", "30 – 50", "50 – 80", "80+", "Not sure yet"],
      facts: [
        { value: "PKR 30,000/Day", label: "conference hall rate" },
        { value: "60–70 Guests", label: "overnight accommodation capacity" },
        { value: "22 Rooms", label: "across villas and apartments" },
        { value: "1 Hr 20 Min", label: "from Islamabad" },
      ],
      optionsTable: {
        headers: ["Corporate Retreat Option", "Suitable For", "Includes"],
        rows: [
          ["Day Corporate Offsite", "Meetings, training, workshops", "Conference hall, tea/lunch options, team activities"],
          ["One-Night Retreat", "Team offsites", "Hall, accommodation, meals, bonfire"],
          ["Two-Night Retreat", "Leadership retreats, multi-day training", "Accommodation, meals, meetings and activities"],
        ],
      },
      highlightsKicker: "Why Himalaya Villas",
      highlightsHeading: "Why teams come to the hills, and come back",
      highlights: [
        {
          title: "Meeting Space and Accommodation in One Location",
          text: [
            "For teams that need a more formal meeting setup, explore our ",
            { link: "conference venue in Murree", href: "/events/conferences-seminars" },
            " for seminars, training sessions and residential programmes.",
          ],
        },
        { title: "Work and downtime in one place", text: "Move from a morning workshop to a forest walk without getting back in the car. The meeting room and villas are on the same property." },
        { title: "Meals handled in-house", text: "Breakfast, working lunches, tea breaks and a team dinner by the bonfire, planned around your agenda and your team's dietary needs." },
        { title: "Rooms for the whole team", text: "Villa accommodation keeps everyone together overnight, which is where much of the real team bonding happens." },
        { title: "One proposal for the whole retreat", text: "Accommodation, meeting space, meals and activities are quoted together, so your finance or admin team gets one clear figure to approve." },
        { title: "Activities built around your goals", text: "Guided trails, problem-solving challenges, bonfire discussions and cooking sessions, mixed with free time for real conversation." },
      ],
    },
    cta: {
      heading: "Plan Your Corporate Retreat in Bhurban, Murree",
      body: "Share your preferred dates, team size and retreat requirements. Our coordinator will prepare a tailored proposal covering meeting space, accommodation, meals and activities.",
      whatsapp: "+92 304 567 9000",
    },
    intro: [
      "Himalaya Villas and Resort provides a corporate retreat setting in Bhurban for teams combining meetings, accommodation, meals and outdoor activities. Located around 1 hour 20 minutes from Islamabad, the property offers a conference hall, 22 rooms across villas and apartments, in-house catering and outdoor spaces for company offsites and multi-day retreats.",
      "Whether you are planning a two-day company offsite for a leadership group or a longer corporate offsite with the whole department, our team handles accommodation, meeting setup, catering, and activities under a single booking. For organisations comparing the best corporate retreat locations in the north, the combination of privacy, mountain air, and easy access is what sets Bhurban apart.",
    ],
    sections: [
      {
        heading: "Why Choose Bhurban for a Corporate Retreat?",
        paragraphs: [
          "Bhurban gives teams a quieter setting away from everyday office routines while remaining accessible from Islamabad. At Himalaya Villas and Resort, meeting facilities, accommodation, meals and outdoor spaces are available in one location, making it practical for day offsites, leadership meetings and multi-day company retreats.",
          "For HR and admin teams shortlisting corporate retreat locations, Bhurban offers cool summers, quiet surroundings, and a setting that encourages people to switch off their screens. It is equally suited to staff retreats that reward a whole department and to executive retreats where a smaller leadership group needs room to think.",
        ],
      },
      {
        heading: "Team Activities for Corporate Retreats in Bhurban",
        paragraphs: [
          "Activities can be planned around the objectives and duration of your retreat. Options may include forest walks, lawn-based group challenges, bonfire discussions, cooking sessions and structured meeting or workshop time.",
        ],
        bullets: [
          "Guided forest trails and problem-solving challenges",
          "Bonfire evenings with team discussions",
          "Outdoor games and group challenges on the lawn",
          "Cooking sessions with our in-house chefs",
          "Workshop and strategy blocks in the meeting room",
        ],
        paragraphsAfter: [
          "The final programme is confirmed according to availability, weather conditions and your team's requirements.",
        ],
      },
      {
        heading: "Retreat Formats We Host",
        bullets: [
          "Team building offsite: one or two nights focused on collaboration, activities, and team dinners.",
          "Leadership and luxury executive retreats: smaller groups, private villas, and facilitated strategy sessions.",
          "Team bonding retreats: relaxed itineraries built around shared meals, trails, and evening bonfires.",
          "Corporate team building retreats: a structured programme of challenges and workshops across two or three days.",
          "Business retreat and planning sessions: focused work blocks with presentation equipment and quiet breakout space.",
        ],
      },
      {
        heading: "Packages and Event Options",
        paragraphs: [
          "We offer corporate event packages that combine accommodation, meeting space, meals, and activities into a single quote, so your finance team receives one clear proposal. Our all inclusive corporate retreats cover everything from arrival tea to the final group dinner, while more flexible bookings let you choose only the elements you need.",
          "Beyond retreats, the estate is one of the more distinctive corporate event venues near the capital, hosting luxury corporate events such as leadership dinners and award evenings, as well as outdoor corporate events on the lawn when the weather allows.",
          [
            "Teams planning a formal celebration after their retreat can also explore our ",
            { link: "gala dinner venue in Murree", href: "/events/award-dinners-gala-nights" },
            " for award nights, annual dinners and corporate evenings in Bhurban.",
          ],
          "The conference hall is PKR 30,000 per day, rooms start from PKR 16,000 per night with breakfast for two, and group rates are available for corporate bookings.",
        ],
      },
      {
        heading: "How Far Is the Corporate Retreat Venue From Islamabad?",
        paragraphs: [
          "Himalaya Villas and Resort is around 1 hour 20 minutes from Islamabad by road, making Bhurban practical for day-return corporate offsites as well as overnight retreats. Teams travelling from Lahore or Karachi can arrive via Islamabad and continue to Bhurban by road.",
          "Whether you call it a corporate trip Murree weekend or a formal team retreat Bhurban programme, our coordinator will build the schedule around your objectives, headcount, and budget.",
        ],
      },
      {
        heading: "How We Plan Your Corporate Retreat",
        paragraphs: [
          "Every corporate retreat is planned around your team size, objectives, accommodation needs and meeting requirements. Whether you are organising a leadership offsite, strategy session or team-building retreat, the programme can be structured around your schedule.",
        ],
        bullets: [
          [{ strong: "Consultation:" }, " Share your preferred dates, team size and retreat objectives."],
          [{ strong: "Custom Planning:" }, " Accommodation, meeting space, meals and activities are combined according to your requirements."],
          [{ strong: "Retreat Setup:" }, " The final meeting arrangement and programme are confirmed before arrival."],
        ],
        paragraphsAfter: [
          [
            { strong: "Stay & Activities:" },
            " Your team can combine structured sessions with meals, outdoor time and overnight accommodation in Bhurban.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "How many people can a corporate retreat at Himalaya Villas host?",
        answer: "Himalaya Villas and Resort offers 22 rooms across villas and apartments, with overnight accommodation for approximately 60–70 guests. Conference hall capacity depends on the seating layout and event setup, so the final delegate capacity is confirmed according to your meeting format and programme requirements.",
      },
      {
        question: "What does a two-day corporate retreat in Bhurban cost?",
        answer: "Corporate retreat pricing depends on team size, accommodation, meals, meeting requirements and activities. The conference hall rate starts from PKR 30,000 per day. Accommodation, catering and activities can be combined into one tailored proposal, with corporate group discounts applied where eligible.",
      },
      {
        question: "Is there a conference hall with projector, sound and Wi-Fi?",
        answer: "Yes, Himalaya Villas and Resort offers a conference hall for corporate meetings, training sessions and workshops. Projector, sound and Wi-Fi requirements should be confirmed when requesting your quote so the team can prepare the meeting setup according to your programme and delegate requirements.",
      },
      {
        question: "How far is Bhurban from Islamabad for a corporate offsite?",
        answer: "Himalaya Villas and Resort is around 1 hour 20 minutes from Islamabad by road, making it suitable for day-return corporate offsites as well as overnight retreats. Teams travelling from Lahore or Karachi can arrive via Islamabad and continue to Bhurban by road.",
      },
      {
        question: "Can a company book the whole estate for a retreat?",
        answer: "Whole-estate booking is available for corporate groups, subject to availability. The full-estate rate is PKR 229,000 per night and includes 22 rooms across the property. Meeting space, meals and activities can be added separately according to the retreat plan and group requirements.",
      },
      {
        question: "Which team activities are available during a corporate retreat?",
        answer: "Activities can include guided forest walks, lawn-based group challenges, bonfire discussions, cooking sessions and structured workshop time. The final activity programme depends on weather, availability and the objectives of your retreat, so the confirmed options should be included in the final proposal.",
      },
    ],
  },
  "product-launches-brand-events": {
    title: "Product Launches & Brand Events",
    description: "Premium venue for memorable product unveilings and showcases.",
    longDescription: "Launch your products in style with our premium event spaces. We provide the perfect backdrop for memorable brand events and product showcases that leave lasting impressions.",
    features: [
      "Premium event venues",
      "Professional AV equipment",
      "Brand customization options",
      "Media and press facilities",
      "Catering and hospitality",
      "Event coordination services"
    ],
    image: "/assets/product-launch1.webp",
    category: "Corporate Events",
    faqs: [
      {
        question: "What venues are available for product launches?",
        answer: "We offer multiple venue options including indoor halls, outdoor terraces, and garden spaces. Each venue can be customized with branding and stage setups."
      },
      {
        question: "Can you handle media and press invitations for launches?",
        answer: "Yes, we provide media coordination services including press releases, media kits, and on-site press facilities to ensure maximum coverage."
      },
      {
        question: "What technical support is available for presentations?",
        answer: "We provide professional AV equipment, lighting systems, sound engineering, and technical staff to ensure smooth presentations throughout your event."
      },
      {
        question: "How early should we book for product launch events?",
        answer: "We recommend booking 2-3 months in advance for product launches to allow adequate time for planning, customization, and coordination."
      }
    ]
  },
  "award-dinners-gala-nights": {
    title: "Award Dinners & Gala Nights",
    description: "Elegant formal evenings with stage, dining, and protocol flow.",
    longDescription: "Host prestigious award ceremonies and gala nights with our elegant formal event packages. We ensure protocol-perfect execution with sophisticated dining and presentation.",
    features: [
      "Elegant dining setup",
      "Professional stage design",
      "Award ceremony coordination",
      "Protocol management",
      "Formal catering services",
      "Security and guest management"
    ],
    image: "/assets/award1.webp",
    category: "Corporate Events",
    intro: [
      "Recognising your team's achievements deserves an evening that feels special. Himalaya Villas and Resort hosts award ceremonies and gala nights on a hillside estate in Bhurban, with a dedicated stage, refined dining, and a coordination team that keeps the programme running to time.",
      "Whether it is a formal corporate dinner for senior leadership or a celebratory annual company party for the whole team, the conference hall or the full estate can be booked so the evening stays private to your guests.",
    ],
    sections: [
      {
        heading: "Evenings We Host",
        bullets: [
          "Award ceremonies recognising top performers and long-serving staff",
          "A company annual dinner to close the year or launch the next one",
          "A company anniversary event marking a business milestone",
          "Client appreciation evenings and other corporate hospitality events",
          "A business dinner event for partners, investors, or visiting delegations",
        ],
      },
      {
        heading: "A Private Setting for Your Gala",
        paragraphs: [
          "As a corporate dinner venue, the estate offers something city hotels rarely can: mountain air, a private setting when you book the full estate, and guest villas for those who would rather stay overnight than drive back late. Unlike most banquet halls for corporate events, the evening can begin with welcome refreshments on the lawn before moving indoors for dinner and the awards.",
          "For organisations comparing corporate party venues near Islamabad, that combination of privacy, scenery, and in-house service is what makes Bhurban stand out.",
        ],
      },
      {
        heading: "Dining and Stage Setup",
        paragraphs: [
          "Our in-house team can plan a plated corporate banquet with formal service or a buffet with live stations, alongside a stage designed for award presentations, speeches, and entertainment. Every corporate dinner event is coordinated around your running order, from guest arrival and seating to the final presentation of the night.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is included in the gala night package?",
        answer: "Our gala packages include elegant dining, stage setup, award presentation coordination, entertainment, and professional event management throughout the evening."
      },
      {
        question: "Can you accommodate award ceremonies of different sizes?",
        answer: "Yes. We host everything from intimate dinners for a small leadership team to larger evenings of around 120 guests, using the indoor hall, the lawn, or both. The exact limit for your date is confirmed in the quote."
      },
      {
        question: "Do you provide trophy and award presentation services?",
        answer: "We coordinate with award designers, provide presentation training, and ensure smooth award distribution protocols during the ceremony."
      },
      {
        question: "What entertainment options are available for gala nights?",
        answer: "We offer live bands, DJs, cultural performances, and guest speakers. All entertainment is professionally coordinated to match your event theme."
      }
    ]
  },
  "conferences-seminars": {
    title: "Conferences & Seminars",
    description: "Professional setup with presentation zones and hospitality.",
    longDescription: "Conduct successful conferences and seminars in our professional facilities. We provide comprehensive setup with presentation zones and exceptional hospitality for business events.",
    features: [
      "Meeting space with presentation equipment",
      "Breakout areas for group sessions",
      "Coffee breaks and catered meals",
      "Registration and welcome area",
      "Technical support staff",
      "Villa accommodation for delegates",
    ],
    image: "/assets/conference1.webp",
    category: "Corporate Events",
    intro: [
      "Himalaya Villas and Resort offers a private conference venue in the hills of Bhurban, a short drive from Islamabad. With the conference hall, or the full estate for complete privacy, the estate gives your delegates a calm, distraction-free setting, with comfortable villa rooms just steps away from the sessions.",
      "From leadership meetings and training days to corporate seminars, our team handles room setup, presentation equipment, catering, and accommodation, so you can focus on the agenda rather than the logistics.",
    ],
    sections: [
      {
        heading: "Flexible Layouts with a Hillside View",
        paragraphs: [
          "Our conference hall is arranged to suit your format, whether that is theatre-style rows for a keynote, a boardroom table for a strategy session, or classroom seating for a workshop. Large windows bring in natural light and hillside views, which makes long days noticeably easier for attendees.",
          "As a conference space, it is designed for focused groups rather than large exhibitions, which is exactly what most corporate conference organisers are looking for: an environment where people listen, contribute, and stay engaged.",
        ],
      },
      {
        heading: "Meeting Packages Built Around Your Agenda",
        paragraphs: [
          "Every corporate meeting package is shaped around your headcount and schedule. A typical package can include:",
        ],
        bullets: [
          "Meeting space hire for half or full days",
          "Projector, screen, and sound system",
          "Morning and afternoon coffee breaks",
          "Buffet or plated lunch and dinner",
          "Villa accommodation for multi-day programmes",
        ],
        paragraphsAfter: [
          "We host corporate meetings and events of every kind, from quarterly reviews and board meetings to product briefings and client workshops, with each quotation tailored to your requirements.",
        ],
      },
      {
        heading: "Why Take Your Next Meeting to the Hills",
        paragraphs: [
          "Among corporate meeting venues near the capital, few combine a working meeting room with private accommodation and a forest setting. That is why companies comparing corporate meeting locations often shortlist Bhurban for sessions that need both focus and a change of scene.",
          "Compared with city meeting venues, the estate removes the usual interruptions, and attendees stay together for meals and evenings, which often leads to better conversations than the sessions themselves. It also works well as a business meeting venue for smaller, senior groups who value privacy and discreet service.",
        ],
      },
      {
        heading: "Location and Access",
        paragraphs: [
          "For organisations looking for a conference venue Murree delegates can reach easily, Bhurban is a short drive from Islamabad and Rawalpindi, with on-site parking for attendees. It is equally suited as a seminar venue Murree training teams can use for one-day sessions or multi-day programmes.",
          "If you need a corporate meeting venue Murree offers with accommodation on site, or a business meeting resort Murree executives can stay at overnight, our events team will prepare a schedule and quotation for your dates.",
        ],
      },
    ],
    faqs: [
      {
        question: "What conference facilities are available?",
        answer: "Our meeting space can be arranged theatre-style, boardroom-style, or classroom-style, with a projector, screen, sound system, and Wi-Fi. Breakout areas are available for group sessions."
      },
      {
        question: "Can you handle multi-day conference arrangements?",
        answer: "Yes, we provide accommodation, catering, and venue management for multi-day conferences. Our team ensures seamless transitions between sessions."
      },
      {
        question: "What catering options are available for conferences?",
        answer: "We offer coffee breaks, buffet lunches, formal dinners, and refreshment stations. All menus can be customized based on your schedule and preferences."
      },
      {
        question: "Is parking available for conference attendees?",
        answer: "Yes, we provide ample parking space with valet services available for larger conferences. Our location is easily accessible from major roads."
      }
    ]
  },
  "team-building-retreats": {
    title: "Team Building Retreats",
    description: "Outdoor + indoor team activities for stronger collaboration.",
    longDescription: "Strengthen team bonds with our comprehensive team-building retreats. Combining outdoor adventures with indoor activities for enhanced collaboration and communication.",
    features: [
      "Team-building activities",
      "Outdoor adventure options",
      "Indoor workshop spaces",
      "Professional facilitators",
      "Accommodation for teams",
      "Catering and meals"
    ],
    image: "/assets/team.webp",
    category: "Corporate Events",
    faqs: [
      {
        question: "What types of team-building activities do you offer?",
        answer: "We provide outdoor adventures, problem-solving challenges, communication exercises, and strategic games. All activities are facilitated by professional trainers."
      },
      {
        question: "Can team-building activities be customized for specific goals?",
        answer: "Yes, we design custom programs based on your team's specific objectives, whether it's improving communication, leadership, or collaboration."
      },
      {
        question: "Are team-building activities suitable for all fitness levels?",
        answer: "We offer activities for all fitness levels and abilities. Our facilitators can adapt exercises to ensure everyone can participate comfortably."
      },
      {
        question: "How long are team-building retreat programs?",
        answer: "Programs range from single-day sessions to multi-day retreats. We recommend 2-3 days for comprehensive team development."
      }
    ]
  },
  "exhibitions-trade-meets": {
    title: "Exhibitions & Trade Meets",
    description: "Structured event space with guided attendee movement.",
    longDescription: "Host successful exhibitions and trade meets in our structured event spaces. We provide guided attendee movement and professional setup for optimal business networking.",
    features: [
      "Exhibition hall setup",
      "Trade booth arrangements",
      "Guided attendee flow",
      "Networking areas",
      "Registration facilities",
      "Catering services"
    ],
    image: "/assets/exibition1.webp",
    category: "Corporate Events",
    faqs: [
      {
        question: "What exhibition spaces are available?",
        answer: "We offer indoor exhibition halls and outdoor spaces that can accommodate 10-100 exhibition booths with proper lighting and utilities."
      },
      {
        question: "Can you help with booth setup and logistics?",
        answer: "Yes, we provide booth setup assistance, equipment rental, and logistics coordination to ensure smooth exhibition operations."
      },
      {
        question: "What facilities are available for trade meet attendees?",
        answer: "We provide registration areas, networking lounges, refreshment stations, and comfortable rest areas throughout the exhibition space."
      },
      {
        question: "Is security provided for exhibition events?",
        answer: "Yes, we provide professional security staff, surveillance systems, and controlled access to ensure safety for exhibitors and attendees."
      }
    ]
  },
  "milestone-birthdays": {
    title: "Milestone Birthdays",
    description: "Theme-based birthday celebrations for all age groups.",
    longDescription: "Celebrate milestone birthdays with our themed celebration packages. From children's parties to adult milestones, we create memorable experiences tailored to every age group.",
    features: [
      "Theme-based decorations",
      "Age-appropriate activities",
      "Catering for all preferences",
      "Entertainment options",
      "Photography services",
      "Gift coordination services"
    ],
    image: "/assets/celebrations3.jpg",
    category: "Family & Social Celebrations",
    h1: "Milestone Birthday Venue in Bhurban, Murree",
    openingAnswer:
      "Himalaya Villas and Resort hosts milestone birthdays, from a 30th or 50th to a parent's 60th, in Bhurban, Murree, about 1 hour 20 minutes from Islamabad. Parties use the lawn, the indoor hall or the Private Hall, with in-house catering, and guests can stay overnight in 22 rooms from PKR 16,000 a night with breakfast for two.",
    capacity: "Tell us your guest count and we will confirm whether the lawn, the hall or both suit your date. Overnight, the estate sleeps 60 to 70 guests across 22 rooms.",
    enquire: {
      text: "Send the date, guest count and whether you want the lawn or an indoor setup. The price is quoted for that event. This page does not publish a catalogue rate. Rooms for guests who stay start from PKR 16,000 per night with breakfast for two, and the full estate is PKR 229,000 per night.",
    },
    intro: [
      "Some birthdays deserve more than a dinner reservation. Himalaya Villas and Resort hosts milestone celebrations — a 30th, 40th, or 50th, a parent's 60th, or a child's first birthday — on a hillside estate in Bhurban, about 1 hour 20 minutes from Islamabad, with a lawn, an indoor hall and 22 rooms for guests who stay the night.",
      "Unlike crowded birthday party places in the city, you celebrate in the hills, with rooms on the same property for guests who want to stay the night. For complete privacy, the full estate can be booked.",
    ],
    sections: [
      {
        heading: "Celebrations for Every Age",
        paragraphs: [
          "We plan themed parties for children and elegant evenings for grown-ups alike. For anyone looking at birthday party venues for adults, the estate offers a refined setting for dinners, live music, and bonfire nights, while families with younger children enjoy open lawns and age-appropriate activities.",
          "Compared with other birthday venues for adults, the difference is that your guests can stay on: villas sit steps from the party, so nobody has to drive back after a late celebration. It is one reason the estate has become a favourite among birthday party places for adults planning a milestone with close friends.",
        ],
      },
      {
        heading: "Indoor and Outdoor Spaces",
        paragraphs: [
          "Our lawn is one of the most scenic outdoor birthday party venues in the region, with pine trees, mountain views, and room for a stage, games, or a bonfire. When the weather turns, the indoor hall becomes a warm birthday party event space with flexible seating and lighting.",
          "For smaller gatherings, the Private Hall and villa lounges are ideal small venues for birthday parties, whether that is a family lunch or an intimate dinner for twenty.",
        ],
      },
      {
        heading: "Packages and Planning",
        paragraphs: [
          "We offer birthday party packages with venue, décor, catering, and entertainment combined into a single quote, or you can reserve the event space for birthday party celebrations on its own and bring your preferred vendors. Either way, our coordinator manages the timings so the cake, speeches, and photographs happen exactly when you want them.",
        ],
      },
      {
        heading: "Why Families Choose Bhurban",
        paragraphs: [
          "Families comparing birthday party locations around Islamabad and Rawalpindi often find that a short drive into the hills turns a party into a proper occasion. Among birthday celebration places in the region, few combine scenery, privacy, and on-site rooms the way this estate does, which is why many guests consider it the best venue for birthday party weekends with family.",
          "If you are looking for a birthday party venue Murree guests will remember, or planning a birthday party in Murree resort style with everyone staying together, booking a private villa for birthday party Murree celebrations keeps the whole weekend relaxed and personal.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can we celebrate a milestone birthday near Islamabad?",
        answer: "Himalaya Villas and Resort in Bhurban, Murree, about 1 hour 20 minutes by road from Islamabad, with a lawn, an indoor hall and rooms on the same property.",
      },
      {
        question: "Can guests stay overnight?",
        answer: "Yes. Rooms start from PKR 16,000 per night with breakfast for two, and up to 60 to 70 guests can stay across 22 rooms.",
      },
      {
        question: "How much does a birthday party cost?",
        answer: "Each party is quoted on date, guest count, menu and décor. Send your details on WhatsApp to +92 304 567 9000 for a written quote.",
      },
      {
        question: "Can you arrange the cake, décor and entertainment?",
        answer: "Tell us what you have in mind and we will tell you what can be arranged for your date.",
      },
    ],
  },
  "eid-gatherings-family-reunions": {
    title: "Eid Gatherings & Family Reunions",
    description: "Large family experiences with full-villa coordination.",
    longDescription: "Celebrate Eid and family reunions in our spacious villas. We provide full coordination for large family gatherings with traditional hospitality and modern comfort.",
    features: [
      "Full villa accommodations",
      "Traditional Eid decorations",
      "Family-style catering",
      "Prayer facilities",
      "Children's activity areas",
      "Transportation coordination"
    ],
    image: "/assets/outdoor-celebrations.jpg",
    category: "Family & Social Celebrations",
    h1: "Eid Gathering & Family Reunion Venue in Bhurban, Murree",
    openingAnswer:
      "Himalaya Villas and Resort hosts Eid gatherings and family reunions in Bhurban, Murree, about 1 hour 20 minutes from Islamabad. Families book rooms, whole villas or apartments, with up to 60 to 70 guests staying across 22 rooms, and the in-house kitchen prepares traditional Eid meals. Breakfast for two is included with every room.",
    capacity: "Tell us your guest count and we will confirm whether the lawn, the hall or both suit your date. Overnight, the estate sleeps 60 to 70 guests across 22 rooms.",
    enquire: {
      text: "Send the date, guest count and whether you want the lawn or an indoor setup. The price is quoted for that event. This page does not publish a catalogue rate. Rooms for guests who stay start from PKR 16,000 per night with breakfast for two, and the full estate is PKR 229,000 per night.",
    },
    intro: [
      "Eid is when families come together, and few settings make that easier than an estate in the hills, about 1 hour 20 minutes from Islamabad. Himalaya Villas and Resort hosts Eid gatherings and family reunions in Bhurban, with spacious villas, family-style catering, and a team that looks after the details so everyone can simply enjoy being together.",
      "From an intimate Eid party with close relatives to a full weekend reunion across several villas and apartments, the estate sleeps 60 to 70 guests across 22 rooms. Families who want the property to themselves can book the full estate.",
    ],
    sections: [
      {
        heading: "Celebrations Across the Festive Season",
        bullets: [
          "Chaand raat party: henna, bangles, music, and festive food on the evening before Eid.",
          "Eid al Fitr event: a relaxed lunch or dinner after Ramadan, with traditional sweets and favourite family dishes.",
          "Eid al Adha event: family meals and gatherings planned around your own schedule across the days of Eid.",
          "Eid dinner party: a formal evening with family-style service for relatives travelling in from other cities.",
        ],
      },
      {
        heading: "Outdoor Celebrations in the Hills",
        paragraphs: [
          "When the weather allows, an outdoor Eid party on our lawn is a family favourite, with mountain views, open space for children to play, and evening lighting for photographs. An Eid garden party works especially well in the warmer months, while an indoor setup keeps winter gatherings warm and comfortable.",
          "Our team plans Eid events of every size, from a single family lunch to a multi-day reunion, with décor, catering, and activities tailored to every generation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can our family spend Eid near Islamabad?",
        answer: "Himalaya Villas and Resort in Bhurban, Murree, about 1 hour 20 minutes by road from Islamabad.",
      },
      {
        question: "How many family members can stay?",
        answer: "Up to 60 to 70 across 22 rooms. The Himalaya Luxury Villa has 4 bedrooms and the Rakaposhi Villa has 5, with up to 3 guests per room.",
      },
      {
        question: "When is Eid in 2027?",
        answer: "Eid-ul-Fitr is expected around 9 to 10 March 2027 and Eid-ul-Adha around 16 to 17 May 2027, depending on the moon sighting.",
      },
      {
        question: "Do you serve Eid meals?",
        answer: "Yes. Our in-house kitchen prepares traditional Eid meals for the family.",
      },
      {
        question: "How much does an Eid stay cost?",
        answer: "Rooms start from PKR 16,000 per night with breakfast for two. The Himalaya Apartment is PKR 60,000, the Rakaposhi Villa PKR 70,000, the Himalaya Luxury Villa PKR 99,000, and the full estate PKR 229,000 per night.",
      },
    ],
  },
  "baby-showers-gender-reveal": {
    title: "Baby Showers & Gender Reveal",
    description: "Soft floral themes and delightful family-focused arrangements.",
    longDescription: "Celebrate the upcoming arrival with our beautiful baby shower and gender reveal packages. Featuring soft floral themes and delightful family-focused arrangements.",
    features: [
      "Soft floral decorations",
      "Gender reveal props",
      "Baby shower games",
      "Gift coordination",
      "Catering for guests",
      "Photography services"
    ],
    image: "/assets/journal-group-new.jpg",
    category: "Family & Social Celebrations",
    faqs: [
      {
        question: "What themes are available for baby showers?",
        answer: "We offer themes like 'Twinkle Twinkle Little Star', 'Safari Adventure', 'Garden Party', and gender reveal themes. All themes include matching decorations."
      },
      {
        question: "Do you provide gender reveal services?",
        answer: "Yes, we offer creative gender reveal options including confetti cannons, balloon pops, cake reveals, and smoke effects for memorable announcements."
      },
      {
        question: "How many guests can attend baby showers?",
        answer: "Our baby shower venues accommodate 15-40 guests comfortably. We provide both indoor and outdoor options depending on weather and preference."
      },
      {
        question: "What food and drinks are served at baby showers?",
        answer: "We serve light refreshments, finger foods, mocktails, and custom baby shower cakes. All menus are designed for the occasion."
      }
    ]
  },
  "graduation-parties": {
    title: "Graduation Parties",
    description: "Celebrate big achievements with stylish event staging.",
    longDescription: "Honor academic achievements with our stylish graduation parties. We create memorable celebrations with sophisticated staging and personalized touches.",
    features: [
      "Graduation theme decorations",
      "Achievement display areas",
      "Photo booth setup",
      "Catering for celebrations",
      "Entertainment options",
      "Gift presentation coordination"
    ],
    image: "/assets/services-events-real.jpg",
    category: "Family & Social Celebrations",
    intro: [
      "Graduation marks years of hard work, and it deserves a celebration to match. Himalaya Villas and Resort hosts graduation parties on a hillside estate in Bhurban, where graduates, families, and friends can celebrate together in calm mountain surroundings.",
      "Unlike busy party venues in the city, your guests enjoy the lawn, the hall, and the views, and for complete privacy, families can book the full estate.",
    ],
    sections: [
      {
        heading: "Indoor and Outdoor Settings",
        paragraphs: [
          "Our pine-lined lawn is a natural outdoor event space for graduation celebrations, with room for a stage, a photo wall, and long tables for family and friends. Families comparing outdoor event venues near Islamabad often choose the estate for its open views and fresh mountain air.",
          "When the weather turns, the indoor hall becomes a warm, flexible event space with staging, sound, and lighting arranged around the graduate's big moment.",
        ],
      },
      {
        heading: "Gatherings of Every Size",
        paragraphs: [
          "For close family and a few classmates, the Private Hall and villa lounges are among the most comfortable small party venues in the region. For bigger celebrations, the full estate works as one of the more spacious party event venues near the capital, hosting up to 150 guests.",
          "Booked as a full estate, it also serves as one of the most relaxed private party venues for families who want the day to feel personal rather than public.",
        ],
      },
      {
        heading: "Dinners, Décor, and Planning",
        paragraphs: [
          "Many families plan an evening meal to honour the graduate, and the estate is a popular choice among dinner party venues in Bhurban, with family-style service, speeches, and a custom celebration cake.",
          "As one of the few outdoor party venues in the hills with villas on site, guests can stay the night after a late celebration. Our coordinator manages décor, catering, and timings so the cap toss, photographs, and speeches happen exactly when you want them.",
        ],
      },
    ],
    faqs: [
      {
        question: "What graduation party themes do you offer?",
        answer: "We offer themes like 'Future is Bright', 'Class of [Year]', 'Career Path', and subject-specific themes. All decorations match the graduate's field of study."
      },
      {
        question: "Can you accommodate large graduation parties?",
        answer: "Yes, we can host 50-150 guests for graduation celebrations. We offer both indoor halls and outdoor garden venues."
      },
      {
        question: "What entertainment is suitable for graduation parties?",
        answer: "We provide DJs, photo booths, memory walls, and live entertainment. All options are age-appropriate and celebration-focused."
      },
      {
        question: "Do you provide graduation ceremony setups?",
        answer: "Yes, we can create mini-ceremony setups with stages, podiums, and seating for small graduation ceremonies or award presentations."
      }
    ]
  },
  "retirement-celebrations": {
    title: "Retirement Celebrations",
    description: "Retirement dinners, speeches and tribute ceremonies for families and organisations in Bhurban, Murree.",
    longDescription: "Honor distinguished careers with our dignified retirement celebrations. We create respectful events that celebrate long professional journeys and achievements.",
    features: [
      "Professional decor themes",
      "Achievement recognition setup",
      "Speech and presentation areas",
      "Formal dining arrangements",
      "Memory lane displays",
      "Guest coordination services"
    ],
    image: "/assets/himalaya-villas-function-hall.png",
    category: "Family & Social Celebrations",
    intro: [
      "Himalaya Villas and Resort hosts retirement celebrations in Bhurban, Murree, for families marking a parent's last day at work and for organisations thanking a long-serving colleague. The hall or lawn, dinner from our in-house kitchen and rooms for the night are all on one estate, about 1 hour 20 minutes by road from Islamabad. We plan the room, the menu and the running order around both the formal tribute and the relaxed meal that follows.",
    ],
    capacity:
      "The guest limit depends on how you want the evening to run. A seated dinner with a stage, a podium and a display of career photographs needs more floor space than a family lunch, so send us your guest list and format and we will confirm the right space in your quote. If former colleagues are travelling from other cities, the estate sleeps 60 to 70 guests across 22 rooms.",
    facilities:
      "A retirement dinner is usually set in the indoor hall, with a speech and presentation area facing the tables. The Private Hall suits a smaller family meal, and the lawn works for a daytime reception. Tell us in advance if you need a microphone, a screen for a career video or a table for shields and gifts, so that each item is written into your quote.",
    seasonalLimits: [
      "March and April: afternoons can be pleasant on the lawn, but showers arrive quickly. Keep the speeches and presentation indoors.",
      "May to September: a comfortable time for older guests escaping the heat of the plains. In July and August, plan the ceremony in the hall because of the monsoon rain.",
      "October and November: good for a lawn lunch in the sun, with dinner moved inside once the temperature drops.",
      "December to February: choose an indoor lunch over a late dinner, so guests who are not staying can drive back in daylight. Snow can delay the road.",
    ],
    enquire: {
      text: "Tell us the preferred date, the number of guests, whether the family or an organisation is hosting, and any tribute you have in mind. We will reply with availability and a quote for your event.",
      whatsappText: "Retirement celebration enquiry. Date, guest count, family or company event, and tribute or presentation plans:",
    },
    sections: [
      {
        heading: "Planning the Tribute Ceremony",
        paragraphs: [
          "A tribute works best when it is short and personal. Many hosts choose two or three speakers, a career video or photo display, and one presentation before dinner is served. Share your running order with our coordinator, and the seating, sound and meal service can be timed around it.",
        ],
        bullets: [
          "Seat the retiree and close family near the stage, with a clear view of the speakers",
          "Collect photographs, certificates and video messages before the event day",
          "Present the shield or gift before the main course, while everyone is seated",
        ],
      },
      {
        heading: "Retirement Dinners and Lunches",
        paragraphs: [
          "Our in-house kitchen prepares halal Pakistani and continental menus, agreed with you before the event. A served meal suits a formal evening, while a buffet gives former colleagues more chance to move between tables. Let us know about low-salt, diabetic or other dietary needs when you choose the menu.",
        ],
      },
    ],
    faqs: [
      {
        question: "What makes retirement celebrations special?",
        answer: "We create dignified celebrations with honor ceremonies, memory sharing, career highlights displays, and elegant dining to celebrate professional achievements."
      },
      {
        question: "Can you accommodate corporate retirement parties?",
        answer: "Yes, we offer both private family retirement celebrations and corporate retirement events with appropriate themes and setups for each."
      },
      {
        question: "What entertainment is appropriate for retirement parties?",
        answer: "We provide elegant entertainment including live bands, tribute performances, and speakers who can share career memories and well wishes."
      },
      {
        question: "How do you honor the retiree during the celebration?",
        answer: "We create special moments including award presentations, memory sharing sessions, career highlight videos, and personalized tribute ceremonies."
      }
    ]
  },
  "farewells-send-offs": {
    title: "Farewells & Send-offs",
    description: "Farewell parties and send-off gatherings in the Bhurban hills, for families, friends and colleagues.",
    longDescription: "Create meaningful farewell memories with our warm send-off celebrations. We design heartfelt events that honor relationships and create lasting positive memories.",
    features: [
      "Warm decor themes",
      "Memory sharing setup",
      "Photo and video presentations",
      "Personalized touches",
      "Catering for comfort food",
      "Guest book and mementos"
    ],
    image: "/assets/himalaya-banquet.png",
    category: "Family & Social Celebrations",
    intro: [
      "When someone is moving abroad, changing cities or leaving a team, a proper send-off gives everyone time together before the departure date. Himalaya Villas and Resort hosts farewell parties in Bhurban, in the hills above Murree, for families, friends, classmates and work teams.",
      "You can keep it to one long lunch or dinner, or stay the night and share breakfast before saying goodbye. The mood is yours to set: a quiet family table, a lively party with music, or an open-mic evening of stories.",
    ],
    capacity:
      "Farewells range from a dozen close friends to a whole department, and guest lists often grow in the last week. Give us a realistic minimum and maximum, and we will suggest a villa lounge, the Private Hall, the main hall or the lawn to match. Groups turning the send-off into an overnight trip can reserve several rooms, a whole villa or all 22 rooms.",
    facilities:
      "Farewell setups are kept informal: shared tables, space to mingle, and a corner for the guest book, photographs and parting gifts. A slideshow or recorded messages from friends who cannot attend can be shown if you request the equipment when booking. Food comes from the in-house kitchen, and it is a nice touch to include the guest of honour's favourite dishes.",
    seasonalLimits: [
      "Spring (March and April): evenings are still cold and rain is common, so treat the lawn as a bonus and book a covered space.",
      "Summer (May to September): the busiest season for families and for students leaving to study abroad. Reserve early, and expect monsoon showers in July and August.",
      "Autumn (October and November): dry, clear days are ideal for group photographs outdoors. Start in the afternoon to use the light.",
      "Winter (December to February): gather inside. If the guest of honour has a flight to catch, leave a spare day between the party and departure, as snow can close or slow the road.",
    ],
    enquire: {
      text: "Send us the departure date, two possible party dates, an approximate headcount and whether anyone will stay overnight. If the party is a surprise, mention that in your first message.",
      whatsappText: "Farewell / send-off enquiry. Preferred dates, approximate headcount, and day event or overnight stay:",
    },
    sections: [
      {
        heading: "Send-offs We Can Help You Plan",
        bullets: [
          [{ strong: "Moving abroad:" }, " a family meal with relatives from different cities, planned before the final week of packing."],
          [{ strong: "Leaving a job or transferring:" }, " a team lunch or evening away from the office, with time for a few words and a gift."],
          [{ strong: "Students and classmates:" }, " a day in the hills or an overnight stay before everyone goes in different directions."],
        ],
        paragraphsAfter: [
          [
            "If the guest of honour is finishing a career rather than starting a new chapter elsewhere, see our ",
            { link: "retirement celebrations", href: "/events/retirement-celebrations" },
            " page.",
          ],
        ],
      },
      {
        heading: "Make It a Day Trip or an Overnight Stay",
        paragraphs: [
          "Bhurban is about 1 hour 20 minutes from Islamabad, so a lunch party is manageable as a day trip. For an evening event, staying over means nobody has to leave early for the drive.",
          [
            "Our ",
            { link: "villas", href: "/accommodations/villas" },
            " keep a group under one roof, and individual ",
            { link: "rooms", href: "/accommodations/rooms" },
            " include breakfast for two.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "What types of farewell events do you host?",
        answer: "We host going-away parties, retirement farewells, relocation celebrations, and goodbye gatherings for various life transitions and career changes."
      },
      {
        question: "How do you make farewell events emotional yet positive?",
        answer: "We balance emotional elements with positive future-focused activities, memory sharing, and celebration of achievements and relationships."
      },
      {
        question: "What activities are good for farewell parties?",
        answer: "We recommend memory sharing, photo displays, gift presentations, future planning activities, and entertainment that reflects the person's interests."
      },
      {
        question: "Can you help with video messages for the person leaving?",
        answer: "Yes, we can arrange video recording stations, coordinate video messages from absent friends, and create compilation videos as keepsakes."
      }
    ]
  },
  "bonfire-stargazing-nights": {
    title: "Bonfire & Stargazing Nights",
    description: "An outdoor evening by the fire under Bhurban's night sky, for couples, families and groups.",
    longDescription: "Experience magical evenings under the stars with our bonfire and stargazing nights. Perfect for creating intimate memories in the serene mountain environment.",
    features: [
      "Bonfire setup with safety measures",
      "Stargazing equipment",
      "Cozy seating arrangements",
      "Hot beverages and snacks",
      "Storytelling sessions",
      "Photography opportunities"
    ],
    image: "/assets/journal-bonfire.jpg",
    category: "Experiences & Activities",
    intro: [
      "Spend an evening around the fire at Himalaya Villas and Resort, with pine forest on every side and far less light than you would find in central Murree. On a clear night in Bhurban, you can warm up with a hot drink, then step away from the flames and look for planets and constellations. It is an outdoor experience that depends on the sky and the wind, so ask about a second possible evening when you book.",
    ],
    capacity:
      "Everyone needs a seat at a safe, comfortable distance from the fire, and telescopes are shared in turns. Smaller groups therefore get more time at the eyepiece. Tell us how many adults and children are coming, and we will confirm the seating for your evening.",
    facilities:
      "The bonfire is set up in a controlled outdoor area with safety barriers and staff supervision. Seating, hot drinks and light snacks are arranged around it, and telescopes, binoculars and star charts are available for the stargazing part. Bring a warm jacket and closed shoes in every season.",
    seasonalLimits: [
      "March to May: cool nights with clear spells between showers. Wind can prevent a fire from being lit, even on a dry evening.",
      "June: warm days, mild nights and late sunsets. The sky is not fully dark until around 9:00 PM, so the fire comes first and the stars later.",
      "July and August: the least reliable months. Monsoon cloud often hides the stars, and rain can cancel the bonfire.",
      "September to November: usually the best balance, with drier weather, clearer skies and earlier darkness. Nights turn cold from October.",
      "December to February: crisp nights can be excellent for stars and it is dark by early evening. The bonfire stays outdoors and goes ahead only when snow, ice and wind allow, so dress for freezing temperatures.",
    ],
    enquire: {
      text: "Share your stay dates, the size of your group and the ages of any children. We will confirm availability and the price. The final go-ahead depends on the weather that day.",
      whatsappText: "Bonfire and stargazing enquiry. Stay dates, number of adults and children, and preferred evening:",
    },
    sections: [
      {
        heading: "Choosing the Best Night for Stargazing",
        bullets: [
          "Check the moon: the nights around a new moon are darkest, while a full moon washes out fainter stars.",
          "Allow about 20 minutes away from the fire and phone screens for your eyes to adjust.",
          "In summer, look for the Milky Way after dark. In winter, Orion is easy for children to find.",
        ],
      },
      {
        heading: "If the Weather Changes",
        paragraphs: [
          "A bonfire cannot be moved indoors. If rain, snow or strong wind rules it out, speak to our team about another evening during your stay or a hot meal inside instead. A cloudy but dry night can still be a good one for the fire, even without the stars.",
          [
            "Staying on the estate makes this easier, since you do not have to drive after dark. See our ",
            { link: "rooms and rates", href: "/accommodations/rooms" },
            ".",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "What time do bonfire nights start?",
        answer: "Our bonfire nights typically begin at sunset and continue until 11:00 PM. We adjust timing based on season and weather conditions for optimal stargazing."
      },
      {
        question: "Is the bonfire safe for children?",
        answer: "Yes, we maintain strict safety measures with controlled fire areas, safety barriers, and trained staff supervision throughout the evening."
      },
      {
        question: "What equipment is provided for stargazing?",
        answer: "We provide telescopes, binoculars, star charts, and guided constellation tours. Our staff helps identify planets and major constellations."
      },
      {
        question: "What food and drinks are served during bonfire nights?",
        answer: "We serve hot beverages, marshmallows for roasting, light snacks, and comfort food. All items are designed for outdoor dining."
      }
    ]
  },
  "guided-trails-forest-walks": {
    title: "Guided Trails & Forest Walks",
    description: "Guided walks through Bhurban's pine forest, from gentle family routes to full-day hikes.",
    longDescription: "Explore the beauty of nature with our guided trails and forest walks. Perfect for groups and couples seeking scenic mountain experiences with expert guidance.",
    features: [
      "Expert trail guides",
      "Nature education sessions",
      "Photography opportunities",
      "Safety equipment provided",
      "Refreshments during walks",
      "Flexible difficulty levels"
    ],
    image: "/assets/murree-forest-pines.jpg",
    category: "Experiences & Activities",
    intro: [
      "Bhurban's pine-covered hillsides are best seen on foot. Guests at Himalaya Villas and Resort can join a guided walk that starts close to their room, without driving into Murree or searching for a trailhead.",
      "Choose a gentle family walk of an hour or so, a longer route with hill views, or a full-day hike for experienced walkers. Your guide selects the route after hearing about your group's fitness, the time available and the condition of the paths.",
    ],
    capacity:
      "A walk moves at the pace of its slowest member, so group size and fitness matter more than venue space. Families and couples can usually follow one route together. Larger school, company or mixed-age groups may need to be split by pace, which we agree with you before the day.",
    facilities:
      "Your guide leads the route, sets the pace and points out features of the forest along the way. Refreshments and safety equipment are arranged to suit the length of the walk. Wear shoes with good grip, and carry water, a light waterproof layer and any personal medication.",
    seasonalLimits: [
      "March and April: fresh, green and cool, but paths can be muddy after rain or melting snow.",
      "May and June: long daylight hours suit full-day hikes. Start early to avoid the midday sun.",
      "July and August: the forest is at its greenest, but monsoon rain makes slopes slippery. Shorter morning walks are the safer choice, and heavy rain or thunder means postponing.",
      "September to November: settled weather and clear views make this the most dependable season. Daylight shortens quickly, so finish well before sunset.",
      "December to February: short walks may be possible on dry or lightly snow-covered paths. Routes close to walkers when there is ice, heavy snow or poor visibility, and longer hikes are best saved for spring.",
    ],
    enquire: {
      text: "Tell us your dates, how many people will walk, their ages and how active they are. We will suggest a suitable route length and confirm guide availability and price.",
      whatsappText: "Guided walk enquiry. Date, number of walkers, ages, fitness level and preferred walk length:",
    },
    sections: [
      {
        heading: "Which Walk Is Right for Your Group?",
        table: {
          headers: ["Walk", "Good for", "What to expect"],
          rows: [
            ["Easy", "Young children, older guests, first-time walkers", "Gentle slopes, regular rests and a relaxed pace"],
            ["Moderate", "Couples, friends and active families", "A steadier pace with some uphill sections"],
            ["Challenging", "Fit, experienced walkers", "Steeper ground and longer distances, up to a full day"],
          ],
        },
      },
      {
        heading: "Planning Around the Weather",
        paragraphs: [
          "Conditions in the Murree hills can change within an hour, so the route is confirmed on the day. If your stay is two nights or longer, keep more than one morning free. Mornings are generally calmer in summer, when storms tend to build later in the day.",
          [
            "After a cool-weather walk, a ",
            { link: "bonfire and stargazing evening", href: "/events/bonfire-stargazing-nights" },
            " is an easy way to end the day.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "What difficulty levels are available for forest walks?",
        answer: "We offer easy, moderate, and challenging trails suitable for all fitness levels. Our guides assess group abilities and select appropriate routes."
      },
      {
        question: "How long are the guided trail walks?",
        answer: "Our trails range from 1-3 hour walks to full-day hikes. We customize duration based on group preferences and fitness levels."
      },
      {
        question: "What should participants wear for forest walks?",
        answer: "We recommend comfortable hiking shoes, weather-appropriate clothing, and small backpacks. We provide a detailed packing list upon booking."
      },
      {
        question: "Are the trails suitable for children and elderly participants?",
        answer: "Yes, we have family-friendly trails with gentle slopes and rest areas. Our guides adjust pace to accommodate all participants."
      }
    ]
  },
  "private-chef-dining-experiences": {
    title: "Private Chef & Dining Experiences",
    description: "A private chef, a menu you choose and a table for 2 to 20 guests in Bhurban, Murree.",
    longDescription: "Indulge in exclusive dining experiences with our private chef services. Enjoy personalized themes and curated food journeys in intimate settings.",
    features: [
      "Private chef services",
      "Customized menus",
      "Mocktail and beverage pairings",
      "Intimate dining settings",
      "Tableside service",
      "Dietary accommodations"
    ],
    image: "/assets/gallery-dining-night.jpg",
    category: "Experiences & Activities",
    intro: [
      "Book a private chef at Himalaya Villas and Resort and enjoy a meal planned around your table: your choice of dishes, your timing and your company. It suits an anniversary dinner for two, a birthday with close family or a special meal during a group stay in Bhurban. Our chefs cook Pakistani, Continental, Chinese and fusion dishes, all halal. You agree the menu before the day, so there is time to source ingredients and plan for allergies or children's portions.",
    ],
    capacity:
      "Private chef meals are arranged for 2 to 20 guests, depending on the setting and the menu. A plated, multi-course dinner works best at a small table, while a larger family group is often happier with shared dishes. For bigger numbers, ask about event catering instead.",
    facilities:
      "Depending on availability, your table can be set in your villa, in a private indoor space or on a terrace in good weather. The service covers menu planning, ingredients, cooking, table setting and serving. A cooking demonstration forms part of the experience, and mocktail or other drink pairings can be added on request.",
    seasonalLimits: [
      "March and April: lunch outdoors can be lovely on a bright day. Evenings are better inside.",
      "May, June and September: the most comfortable months for a terrace dinner. Bring a shawl or light jacket, as it cools down after sunset.",
      "July and August: sudden rain is likely, so we recommend an indoor table, with the terrace as an option if the evening stays dry.",
      "October and November: a late lunch in the sun is a better choice than dinner outside, because plated food cools quickly.",
      "December to February: dining indoors suits soups, slow-cooked dishes and hot desserts. Confirm your menu early, since snow on the road can affect ingredient deliveries.",
    ],
    enquire: {
      text: "Send the date, meal time, number of diners, preferred cuisine and any allergies. The price depends on the menu and the number of guests, and we will confirm it in writing.",
      whatsappText: "Private chef dining enquiry. Date, lunch or dinner, number of diners, preferred cuisine and dietary needs:",
    },
    sections: [
      {
        heading: "How to Plan Your Menu",
        bullets: [
          [{ strong: "Start with the occasion." }, " A romantic dinner, a family lunch and a birthday meal each need a different pace and style of service."],
          [{ strong: "Pick a cuisine and a few favourites." }, " The chef can build the remaining courses around them."],
          [{ strong: "List allergies and dietary needs." }, " Mention spice levels, vegetarian guests and children at the same time."],
          [{ strong: "Agree the serving time." }, " This matters most if you have a cake, a surprise or a sunset view in mind."],
        ],
      },
      {
        heading: "Private Dining During Your Stay",
        paragraphs: [
          [
            "A private meal is easy to add to a ",
            { link: "villa stay", href: "/accommodations/villas" },
            ", with no drive to a Murree restaurant and no need to rush the last course. To see other ways to eat at the estate, visit our ",
            { link: "dining page", href: "/dining" },
            ".",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "What types of cuisine do private chefs specialize in?",
        answer: "Our chefs specialize in Pakistani, Continental, Chinese, and fusion cuisine. We can accommodate specific dietary preferences and cultural requirements."
      },
      {
        question: "Can private chef experiences be customized for special occasions?",
        answer: "Absolutely! We design menus for anniversaries, birthdays, or romantic dinners with personalized dishes and presentation styles."
      },
      {
        question: "How many guests can private chef experiences accommodate?",
        answer: "Our private chef services can accommodate 2-20 guests depending on the venue and menu complexity. We offer intimate and group dining options."
      },
      {
        question: "What is included in the private chef dining experience?",
        answer: "The experience includes custom menu planning, ingredient sourcing, cooking demonstration, table setting, and service. Mocktail and beverage pairings are available upon request."
      }
    ]
  },
  "adventure-outdoor-activities": {
    title: "Adventure & Outdoor Activities",
    description: "Thrilling mountain activities designed for safe fun.",
    longDescription: "Get your adrenaline pumping with our thrilling mountain activities. All adventures are designed with safety as the top priority while maximizing excitement and fun.",
    features: [
      "Professional adventure guides",
      "Safety equipment provided",
      "Multiple activity options",
      "Group coordination",
      "First aid support",
      "Weather contingency plans"
    ],
    image: "/assets/experience4.jpg",
    category: "Experiences & Activities",
    faqs: [
      {
        question: "What adventure activities are available?",
        answer: "We offer rock climbing, hiking and mountain biking. All activities are supervised by certified instructors."
      },
      {
        question: "Are adventure activities suitable for beginners?",
        answer: "Yes, we provide beginner-friendly options with comprehensive safety briefings and gradual progression to more challenging activities."
      },
      {
        question: "What safety measures are in place for adventure activities?",
        answer: "We provide professional instructors, safety equipment, emergency protocols, and first aid stations. All activities meet international safety standards."
      },
      {
        question: "What is the minimum age for adventure activities?",
        answer: "Age requirements vary by activity - typically 8+ for easier activities and 12+ for more challenging ones. Parental consent is required for minors."
      }
    ]
  },
  "workshops-creative-sessions": {
    title: "Workshops & Creative Sessions",
    description: "Hands-on workshops for teams, families, and creators.",
    longDescription: "Unleash creativity with our hands-on workshops and sessions. Perfect for teams, families, and creative individuals looking to learn and create together.",
    features: [
      "Professional instructors",
      "All materials provided",
      "Various workshop topics",
      "Group size accommodation",
      "Take-home creations",
      "Photography of process"
    ],
    image: "/assets/gallery-interior.jpg",
    category: "Experiences & Activities",
    faqs: [
      {
        question: "What types of workshops do you offer?",
        answer: "We offer art workshops, cooking classes, photography sessions, craft making, and creative writing workshops. All are taught by experienced instructors."
      },
      {
        question: "Can workshops be customized for corporate teams or families?",
        answer: "Yes, we design custom workshops for team building, family bonding, or skill development. We tailor content to your specific goals."
      },
      {
        question: "How long do creative sessions typically last?",
        answer: "Workshops range from 2-hour introductory sessions to full-day intensive workshops. We offer flexible scheduling based on your needs."
      },
      {
        question: "Do participants take home their creations?",
        answer: "Yes, all participants take home their completed projects. We provide packaging and care instructions for all creative works."
      }
    ]
  },
  "photography-content-packages": {
    title: "Photography & Content Packages",
    description: "Professional coverage for weddings and brand campaigns.",
    longDescription: "Capture your special moments with our professional photography and content packages. Perfect for weddings, events, and brand campaigns requiring high-quality visual content.",
    features: [
      "Professional photographers",
      "Videography services",
      "Drone footage options",
      "Post-production editing",
      "Same-day preview options",
      "Online gallery delivery"
    ],
    image: "/assets/gallery-exterior.jpg",
    category: "Experiences & Activities",
    faqs: [
      {
        question: "What photography services are included?",
        answer: "Our packages include professional photographers, videographers, editing services, and online galleries. We provide both candid and posed photography."
      },
      {
        question: "Can photography packages be customized for specific events?",
        answer: "Yes, we customize packages for weddings, corporate events, family portraits, and brand campaigns. We adapt to your specific needs."
      },
      {
        question: "How long does it take to receive edited photos and videos?",
        answer: "Standard delivery is 2-3 weeks for photos and 4-6 weeks for videos. Express delivery options are available for urgent needs."
      },
      {
        question: "Do you provide drone photography and videography?",
        answer: "Yes, we offer drone services for aerial photography and videography, weather permitting. All drone operations follow local regulations."
      }
    ]
  },
  "yoga-meditation-retreats": {
    title: "Yoga & Meditation Retreats",
    description: "Mindful sessions with serene mountain environments.",
    longDescription: "Find inner peace with our yoga and meditation retreats. Experience mindful sessions in the serene mountain environment that promotes relaxation and spiritual wellness.",
    features: [
      "Quiet time on the estate for the group in residence",
      "A low-screen routine when you ask for one",
      "Lawn or villa space for yoga",
      "Meal times arranged with the stay",
      "Weather backup if the lawn is not usable",
      "An enquiry before any outside instructor is booked"
    ],
    image: "/assets/experience-morning.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What yoga styles are taught in the retreats?",
        answer: "We offer Hatha, Vinyasa, Restorative, and Meditation yoga. Our instructors can accommodate all levels from beginners to advanced practitioners."
      },
      {
        question: "How long are yoga and meditation retreat programs?",
        answer: "Our retreats range from weekend programs (2-3 days) to week-long immersive experiences. We also offer single-day workshops."
      },
      {
        question: "Do you provide yoga mats and equipment?",
        answer: "Yes, we provide all necessary equipment including yoga mats, blocks, straps, and meditation cushions. You can bring your own if preferred."
      },
      {
        question: "Are meals included in the yoga retreat packages?",
        answer: "Yes, all meals are included and focus on healthy, nourishing vegetarian options. We can accommodate dietary restrictions with advance notice."
      }
    ]
  },
  "digital-detox-experiences": {
    title: "Digital Detox Experiences",
    description: "Low-screen peaceful stays with curated routines.",
    longDescription: "Disconnect from digital noise with our detox experiences. Enjoy peaceful stays with curated routines designed to restore balance and mental clarity.",
    features: [
      "Screen-free environments",
      "Curated daily routines",
      "Nature immersion activities",
      "Mindfulness practices",
      "Healthy meal plans",
      "Reading and reflection spaces"
    ],
    image: "/assets/experience-dawn.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What does a digital detox experience include?",
        answer: "Our digital detox includes secure storage for devices, alternative activities, nature walks, meditation sessions, and creative workshops to replace screen time."
      },
      {
        question: "Can emergency calls be made during digital detox?",
        answer: "Yes, we provide emergency communication access. Guests can check important messages at designated times while maintaining the detox experience."
      },
      {
        question: "What activities replace digital entertainment?",
        answer: "We offer board games, reading, art therapy, nature exploration, meditation, and social activities that encourage face-to-face interaction."
      },
      {
        question: "How long are digital detox programs?",
        answer: "Programs range from weekend retreats to week-long experiences. We recommend minimum 3 days for meaningful digital disconnection."
      }
    ]
  },
  "health-fitness-camps": {
    title: "Health & Fitness Camps",
    description: "Active wellness programs with guided outdoor workouts.",
    longDescription: "Boost your fitness with our health and fitness camps. Enjoy active wellness programs with guided outdoor workouts in the refreshing mountain air.",
    features: [
      "Certified fitness trainers",
      "Outdoor workout sessions",
      "Nutritional guidance",
      "Fitness assessments",
      "Group exercise classes",
      "Recovery facilities"
    ],
    image: "/assets/villa-terrace.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What fitness activities are included in the camps?",
        answer: "Our fitness camps include yoga, strength training, cardio workouts, hiking, and group fitness classes suitable for all levels."
      },
      {
        question: "Are personal trainers available during fitness camps?",
        answer: "Yes, certified personal trainers provide guidance, create custom workout plans, and ensure proper form and technique throughout the camp."
      },
      {
        question: "What is the typical daily schedule for fitness camps?",
        answer: "Days include morning yoga, fitness classes, healthy meals, outdoor activities, and evening relaxation. Schedules are balanced for optimal results."
      },
      {
        question: "Can beginners join fitness camps?",
        answer: "Absolutely! Our camps accommodate all fitness levels with modified exercises and progressive intensity. Beginners receive extra guidance and support."
      }
    ]
  },
  "holistic-healing-programs": {
    title: "Quiet Mountain Retreats",
    description: "Unhurried stays in the pine forest for a proper rest.",
    longDescription: "Take a quiet break in the mountains. Stay in a room, a whole villa, or the full estate at Himalaya Villas and Resort in Bhurban, about 1 hour 20 minutes from Islamabad, and spend your days on forest walks and your evenings by the bonfire or at the outdoor cinema.",
    features: [
      "Rooms, whole villas, or the full estate",
      "Breakfast for two included with every room",
      "Forest walks around Bhurban",
      "Bonfire evenings",
      "Full outdoor cinema setup on the estate",
      "Quiet, unhurried pace"
    ],
    image: "/assets/philosophy-interior.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What does a quiet retreat stay include?",
        answer: "Your room or villa with breakfast for two included per room. Executive rooms start at PKR 16,000 per night, Luxury rooms are PKR 27,000, and whole villas run PKR 70,000 to 99,000."
      },
      {
        question: "Can a group book a retreat together?",
        answer: "Yes. Groups can book several rooms, a whole villa, or the full estate (22 rooms, 60 to 70 guests) at PKR 229,000 per night. The full estate is the only option where your group has the property to itself."
      },
      {
        question: "Is there a conference hall for workshops or group sessions?",
        answer: "Yes. Our conference hall is available at PKR 30,000 per day."
      },
      {
        question: "How do I book?",
        answer: "Message us on WhatsApp at +92 304 567 9000 with your dates and group size."
      }
    ]
  },
  "luxury-honeymoon-packages": {
    title: "Honeymoon Stay in Bhurban, Murree",
    h1: "Honeymoon Stay in Bhurban, Murree",
    metaTitle: "Honeymoon Stay in Bhurban, Murree | Himalaya Villas",
    metaDescription:
      "A honeymoon stay in the Bhurban hills, about 1 hr 20 min from Islamabad. Luxury rooms from PKR 27,000 a night with breakfast for two.",
    description: "A quiet couples' stay in the pine forest, about 1 hour 20 minutes from Islamabad.",
    longDescription:
      "Himalaya Villas and Resort offers honeymoon stays in Bhurban, Murree, about 1 hour 20 minutes from Islamabad. Couples choose a Luxury room from PKR 27,000 a night or the Himalaya Luxury Villa with its own private garden, set in pine forest with mountain views. Breakfast for two is included every morning; lunch and dinner come from the in-house kitchen at menu rates.",
    features: [
      "Luxury room or villa for your dates",
      "Breakfast for two every morning",
      "Mountain and pine-forest views",
      "Lawns and forest walks on the property",
      "In-house restaurant for lunch and dinner",
    ],
    image: "/assets/villa-honeymoon-real.jpg",
    category: "Wellness & Retreats",
    capacityHeading: "Rooms and rates",
    capacity:
      "Luxury room: from PKR 27,000 per night. Himalaya Luxury Villa (4 bedrooms, private gardens): PKR 99,000 per night. Breakfast for two is included; each extra guest is PKR 1,200.",
    facilities:
      "You stay at the estate in Mohra Iswal, near Kashmiri Bazar, Bhurban. The lawns, forest walks and the in-house restaurant are all on the property, so there is no need to drive anywhere once you arrive.",
    seasonalLimits: [
      "May to September: mild days and cool evenings. July and August can bring heavy rain, so an outdoor plan needs an indoor backup.",
      "October and November: clear days and cold evenings. Plan heating after sunset.",
      "December to February: cold days, often with snow. Pack warm clothes.",
      "March and April: the weather changes quickly. Keep a backup plan.",
    ],
    enquire: {
      text: "Send your dates on WhatsApp, or book your room online.",
      whatsappText: "Hi, we'd like to book a honeymoon stay at Himalaya Villas. Dates:",
    },
    bookStayHref: "/book-your-stay",
    guideLinks: [
      { href: "/accommodations/villas", title: "Our villas" },
      { href: "/accommodations/rooms", title: "Rooms and rates" },
      { href: "/guides/getting-here", title: "Getting here" },
    ],
    faqs: [
      {
        question: "What is included in a honeymoon stay?",
        answer: "Your room or villa and breakfast for two every morning. Lunch and dinner are served by our in-house kitchen at menu rates.",
      },
      {
        question: "How much does a honeymoon stay cost?",
        answer: "A Luxury room starts from PKR 27,000 per night with breakfast for two. The Himalaya Luxury Villa, with four bedrooms and private gardens, is PKR 99,000 per night.",
      },
      {
        question: "How far is Himalaya Villas from Islamabad?",
        answer: "About 1 hour 20 minutes by road. The estate is at Mohra Iswal, near Kashmiri Bazar in Bhurban.",
      },
      {
        question: "How do we book?",
        answer: "Message us on WhatsApp at +92 304 567 9000 with your dates, or book online at himalayavillas.com/book-your-stay.",
      },
    ],
  }
};

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = eventDetails[slug];
  
  if (!event) {
    return createPageMetadata({
      title: "Event Not Found | Himalaya Villas and Resort",
      description: "The requested event could not be found.",
      path: `/events/${slug}`,
    });
  }

  const metadata = createPageMetadata({
    title: event.titleTag ?? event.metaTitle ?? event.title,
    description: event.metaDescription ?? event.longDescription,
    path: `/events/${slug}`,
    keywords: [event.title, event.category, "Himalaya Villas", "Bhurban", "Murree", "Nikkah venue"],
    ogImage: event.image,
    appendSiteBrand: false,
  });
  return event.titleTag ? { ...metadata, title: event.titleTag } : metadata;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  if (!eventDetails[slug]) return cmsRouteMetadata(`/events/${slug.toLowerCase()}`);
  return withEditedPageSeo(`/events/${slug}`, await baseMetadata(props));
}

/** Event pages whose FAQ is also published as FAQPage structured data. */
const FAQ_SCHEMA_SLUGS = new Set([
  "corporate-retreat-packages",
  "valima-wedding-dinner",
  "luxury-honeymoon-packages",
  "milestone-birthdays",
  "eid-gatherings-family-reunions",
]);

/** Main event pages, linked from every event page's related block. */
const MAIN_EVENT_LINKS = [
  { href: "/events/nikah-wedding-reception", title: "Nikah & Wedding Reception Venue in Bhurban, Murree" },
  { href: "/events/corporate-retreat-packages", title: "Corporate Retreat Venue in Bhurban, Murree" },
  { href: "/events/luxury-honeymoon-packages", title: "Honeymoon Stay in Bhurban, Murree" },
  { href: "/events/milestone-birthdays", title: "Milestone Birthday Venue in Bhurban, Murree" },
  { href: "/events/eid-gatherings-family-reunions", title: "Eid Gathering & Family Reunion Venue in Bhurban, Murree" },
];

const STAY_LINKS = [
  { href: "/accommodations/rooms", title: "Rooms from PKR 16,000 a night, breakfast for two included" },
  { href: "/accommodations/suites", title: "Suites at Himalaya Villas and Resort" },
  { href: "/accommodations/villas", title: "Whole villas and apartments for families and groups" },
];

/** Related event pages (the main event pages first, then the same category) plus accommodation pages. */
function relatedEventAndStayLinks(slug: string, category: string) {
  const sameCategory = Object.entries(eventDetails)
    .filter(([s, d]) => d.category === category && s !== slug && !isLegacyRedirectSource(`/events/${s}`))
    .map(([s, d]) => ({ href: `/events/${s}`, title: d.h1 ?? d.title }));
  const events: { href: string; title: string }[] = [];
  for (const link of [...MAIN_EVENT_LINKS.filter((l) => l.href !== `/events/${slug}`), ...sameCategory]) {
    if (events.length >= 6) break;
    if (!events.some((e) => e.href === link.href)) events.push(link);
  }
  return [...events, ...STAY_LINKS];
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = eventDetails[slug];

  if (!event) return <CmsRoute path={`/events/${slug.toLowerCase()}`} />;

  const capacity =
    event.capacity && !event.capacity.includes("[")
      ? event.capacity
      : event.category.startsWith("Corporate") || event.category.startsWith("Music")
        ? "Multiple groups and families can stay at the same time, typically up to about 120 guests. This is a villa estate, not a convention hall or a public venue."
        : "Multiple groups and families can stay at the same time. The space is matched to your guest count. The indoor and lawn limit for the date is confirmed in the quote.";
  const seasonalLimits = event.seasonalLimits ?? [
    "May to September: mild days and cool evenings. July and August can bring heavy rain, so an outdoor plan needs an indoor backup.",
    "October and November: clear days and cold evenings. Plan heating after sunset.",
    "December to February: hold the gathering indoors. Snow can slow the road, so ask guests to travel earlier in the day.",
    "March and April: the weather changes quickly. Keep a backup plan.",
  ];
  const enquiryUrl = `${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    event.enquire?.whatsappText ?? `Event enquiry: ${event.title}. Date, guest count, and indoor or outdoor preference.`,
  )}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: event.title,
    serviceType: event.category,
    description: event.openingAnswer ?? event.landing?.openingAnswer ?? event.longDescription,
    provider: RESORT_REF,
    ...(slug === "corporate-retreat-packages"
      ? {
          offers: {
            "@type": "Offer",
            name: "Conference hall, per day",
            price: "30000",
            priceCurrency: "PKR",
          },
        }
      : {}),
    image: absoluteUrl(event.image),
    url: absoluteUrl(`/events/${slug}`),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Bhurban, Murree, Pakistan",
    },
  };

  const eventGuides = (
    <RelatedGuides
      heading={event.guideLinks ? "Planning guides" : "Related events and stays"}
      guides={event.guideLinks ?? relatedEventAndStayLinks(slug, event.category)}
    />
  );

  if (slug === "nikah-wedding-reception") {
    const related = Object.entries(eventDetails)
      .filter(([eventSlug, details]) => details.category === event.category && eventSlug !== slug && !isLegacyRedirectSource(`/events/${eventSlug}`))
      .slice(0, 3)
      .map(([relatedSlug, details]) => ({
        slug: relatedSlug,
        title: details.title,
        description: details.description,
        image: details.image,
      }));

    return (
      <>
        <JsonLd
          items={[
            { id: `event-${slug}`, data: jsonLd },
            {
              id: `event-${slug}-faq`,
              data: {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: event.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
            },
          ]}
        />
        <NikahWeddingPage
          event={{
            title: event.title,
            description: event.description,
            longDescription: event.longDescription,
            intro: event.intro,
            whyChoose: event.whyChoose,
            venues: event.venues,
            venueGuide: event.venueGuide,
            timeline: event.timeline,
            features: event.features,
            category: event.category,
            faqs: event.faqs,
          }}
          related={related}
        >
          {eventGuides}
        </NikahWeddingPage>
      </>
    );
  }

  const landing = event.landing;
  const highlightIcons = [ShieldCheck, Sparkles, ChefHat, BedDouble, Calendar, Users];

  return (
    <div className={`min-h-screen bg-white ${landing ? "pb-16 lg:pb-0" : ""}`}>
      <JsonLd items={[{ id: `event-${slug}`, data: jsonLd }]} />

      {FAQ_SCHEMA_SLUGS.has(slug) && (
        <JsonLd
          items={[
            {
              id: `event-${slug}-faq`,
              data: {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: event.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
            },
          ]}
        />
      )}
      {landing ? (
        <>
          {/* Ad landing hero: headline + proof points + lead form above the fold */}
          <section className="relative overflow-hidden">
            <Image src={event.image} alt={event.h1 ?? event.title} fill priority sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
            <Navbar />

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-32 md:pt-40 lg:min-h-[92vh] lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-20">
              <div>
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/95 backdrop-blur-sm">
                  {event.category.startsWith("Corporate") ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#c9a55b]" />
                  ) : (
                    <Heart className="h-3.5 w-3.5 text-[#c9a55b]" />
                  )}
                  {landing.kicker}
                </p>
                <h1 className="font-display max-w-2xl text-4xl leading-[1.08] text-white md:text-6xl">
                  {event.h1 ?? event.title}
                </h1>
                {landing.openingAnswer && (
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{landing.openingAnswer}</p>
                )}
                {landing.heroText && (
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{landing.heroText}</p>
                )}
                <ul className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
                  {landing.heroPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-white/95">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c9a55b]">
                        <Check className="h-3 w-3 text-[#1b1407]" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <EventLeadForm
                id="quote"
                source={`event-hero-${landing.formKey}`}
                eventLabel={landing.eventLabel}
                heading={landing.formHeading}
                subheading={landing.formSubheading}
                submitLabel={landing.submitLabel}
                guestLabel={landing.guestLabel}
                guestOptions={landing.guestOptions}
              />
            </div>
          </section>

          {/* Fact strip */}
          <section className="border-b border-[#eadfcd] bg-white">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-8 md:grid-cols-4 md:py-10">
              {landing.facts.map((fact, index) => {
                const Icon = [Heart, Users, BedDouble, MapPin][index] ?? Sparkles;
                return (
                  <div key={fact.label} className="flex items-center gap-3 md:justify-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4ecde] text-[#9a7b3a]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-xl leading-none text-neutral-900 md:text-2xl">{fact.value}</p>
                      <p className="mt-1 text-xs text-neutral-500">{fact.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {landing.optionsTable && (
            <section className="bg-white py-12 md:py-16">
              <div className="mx-auto max-w-5xl px-6">
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                  <table className="w-full border-collapse text-left text-sm md:text-base">
                    <thead>
                      <tr className="bg-[#faf7f1]">
                        {landing.optionsTable.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="border-b border-gray-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b6914]"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {landing.optionsTable.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-gray-100 last:border-b-0">
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th key={cellIndex} scope="row" className="px-4 py-3 align-top font-semibold text-neutral-900">
                                {cell}
                              </th>
                            ) : (
                              <td key={cellIndex} className="px-4 py-3 align-top leading-relaxed text-gray-600">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Highlight cards */}
          <section className="bg-[#faf7f1] py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-12 max-w-3xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7b3a]">{landing.highlightsKicker}</p>
                <h2 className="font-display mt-3 text-3xl text-neutral-900 md:text-5xl">{landing.highlightsHeading}</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {landing.highlights.map((item, index) => {
                  const Icon = highlightIcons[index % highlightIcons.length];
                  return (
                    <div
                      key={item.title}
                      className="group relative overflow-hidden rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c9a55b]/60 hover:shadow-[0_20px_50px_rgba(40,30,15,0.10)] md:p-8"
                    >
                      <span className="pointer-events-none absolute right-6 top-4 font-display text-6xl leading-none text-[#f4ecde] transition group-hover:text-[#efe2c9]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c1914] text-[#c9a55b]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="relative text-lg font-semibold text-neutral-900 md:text-xl">{item.title}</h3>
                      <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                        <Rich text={item.text} />
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-10 text-center">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1c1914] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-black"
                >
                  Check Availability <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <Navbar />

          {/* Hero Section */}
          <section className="relative min-h-150 overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 flex items-center justify-center min-h-150 px-6">
              <div className="text-center text-white max-w-4xl">
                <div className="flex items-center justify-center gap-3 text-[#c9a55b] text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] mb-6">
                  <span className="h-px w-8 bg-[#c9a55b]"></span>
                  <span>{event.category}</span>
                  <span className="h-px w-8 bg-[#c9a55b]"></span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
                  {event.h1 ?? event.title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
                  {event.openingAnswer ?? event.description}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Desktop: everything after the hero sits beside a quote form that stays in view down to the footer. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="min-w-0">
      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 gap-12">
            {/* Left Content */}
            <div>
              <div className="prose prose-lg max-w-none">
                <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-6">
                  About This Experience
                </h2>
                {event.intro ? (
                  event.intro.map((paragraph, pindex) => {
                    const link = event.introLinks?.find((l) => l.paragraph === pindex);
                    if (!link) {
                      return (
                        <p key={pindex} className="text-gray-600 leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      );
                    }
                    const pos = paragraph.indexOf(link.text);
                    if (pos < 0) {
                      return (
                        <p key={pindex} className="text-gray-600 leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      );
                    }
                    return (
                      <p key={pindex} className="text-gray-600 leading-relaxed mb-4">
                        {paragraph.slice(0, pos)}
                        <Link
                          href={link.href}
                          className="font-medium text-[#8b6914] underline underline-offset-4 hover:text-[#6d5210] transition-colors"
                        >
                          {link.text}
                        </Link>
                        {paragraph.slice(pos + link.text.length)}
                      </p>
                    );
                  })
                ) : (
                  <p className="text-gray-600 leading-relaxed mb-8">
                    {event.longDescription}
                  </p>
                )}
                
                <h3 className="font-display text-2xl text-neutral-900 mb-6">
                  What&apos;s Included
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                  {event.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 rounded-2xl border border-[#eadfcd] bg-[#faf7f1] p-4 transition hover:border-[#c9a55b]/60 hover:bg-white hover:shadow-sm">
                      <div className="w-6 h-6 rounded-full bg-[#c9a55b] flex items-center justify-center shrink-0 mt-1">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 md:text-base">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 space-y-8 rounded-2xl border border-[#e5e1d8] bg-[#faf7f1] p-6 md:p-8">
                  <div>
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">{event.capacityHeading ?? "Capacity"}</h3>
                    <p className="text-gray-600 leading-relaxed">{capacity}</p>
                    {event.capacityExtra && (
                      <div className="mt-6">
                        <h4 className="font-display text-xl text-neutral-900 mb-3">{event.capacityExtra.heading}</h4>
                        {event.capacityExtra.paragraphs?.map((paragraph) => (
                          <p key={paragraph} className="text-gray-600 leading-relaxed mb-3">{paragraph}</p>
                        ))}
                        {event.capacityExtra.bullets && (
                          <ul className="list-disc space-y-1 pl-5 text-gray-600 leading-relaxed">
                            {event.capacityExtra.bullets.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">Facilities</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {event.facilities ??
                        "The gathering uses the villa estate at Mohra Iswal, Bhurban: the lawn, indoor space, villa rooms for guests who stay, and in-house coordination. Sound, décor and catering are confirmed in the quote rather than sold as a fixed package."}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">Seasonal limits</h3>
                    <ul className="space-y-2">
                      {seasonalLimits.map((item) => (
                        <li key={item} className="text-gray-600 leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">Enquire</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {event.enquire?.text ??
                        "Send the date, guest count and whether you want the lawn or an indoor setup. The price is quoted for that event. This page does not publish a catalogue rate."}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {landing && (
                        <a
                          href="#quote"
                          className="inline-flex items-center rounded-lg bg-[#1c1914] px-5 py-3 text-sm font-semibold text-white hover:bg-black"
                        >
                          Get a Quote
                        </a>
                      )}
                      {event.bookStayHref && (
                        <Link
                          href={event.bookStayHref}
                          className="inline-flex items-center rounded-lg bg-[#1c1914] px-5 py-3 text-sm font-semibold text-white hover:bg-black"
                        >
                          Book your stay
                        </Link>
                      )}
                      <a
                        href={enquiryUrl}
                        className="inline-flex items-center rounded-lg bg-[#c9a55b] px-5 py-3 text-sm font-semibold text-[#1b261b] hover:bg-[#ebd59f]"
                      >
                        WhatsApp {SITE_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {event.sections?.map((section, index) => (
                  <div key={index} className="mt-14">
                    <h3 className="font-display text-2xl text-neutral-900 mb-4">{section.heading}</h3>
                    {section.table && (
                      <div className="mb-4 overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                        <table className="w-full border-collapse text-left text-sm">
                          <thead>
                            <tr className="bg-[#faf7f1]">
                              {section.table.headers.map((header) => (
                                <th key={header} className="border-b border-gray-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b6914]">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, rowIndex) => (
                              <tr key={rowIndex} className="border-b border-gray-100 last:border-b-0">
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex} className="px-4 py-3 align-top leading-relaxed text-gray-600">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {section.paragraphs?.map((paragraph, pindex) => (
                      <p key={pindex} className="text-gray-600 leading-relaxed mb-4"><Rich text={paragraph} /></p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 mb-4">
                        {section.bullets.map((item) => (
                          <li key={richTextToString(item)} className="flex items-start gap-3 text-gray-700">
                            <div className="w-6 h-6 rounded-full bg-[#c9a55b] flex items-center justify-center shrink-0 mt-0.5">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span><Rich text={item} /></span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.paragraphsAfter?.map((paragraph, pindex) => (
                      <p key={`after-${pindex}`} className="text-gray-600 leading-relaxed mb-4"><Rich text={paragraph} /></p>
                    ))}
                  </div>
                ))}

                {event.galleryImages && event.galleryImages.length > 0 && (
                  <div className="mt-14">
                    <h3 className="font-display text-2xl text-neutral-900 mb-6">{event.galleryHeading ?? "Gallery"}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {event.galleryImages.map((src, idx) => (
                        <div key={idx} className={`overflow-hidden rounded-3xl bg-gray-100 ${idx === 0 && event.galleryImages!.length % 2 === 1 ? "md:col-span-2" : ""}`}>
                          <Image
                            src={src}
                            alt={`${event.title} gallery ${idx + 1}`}
                            width={800}
                            height={600}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile form (desktop uses the sticky aside below) */}
            <div className="lg:hidden">
              {landing ? (
                <div>
                  <EventLeadForm
                    id="inquiry-form"
                    source={`event-section-${landing.formKey}`}
                    eventLabel={landing.eventLabel}
                    variant="section"
                    heading="Get Your Quote"
                    subheading="Date, numbers and anything you have in mind. We reply with availability and one clear quote."
                    submitLabel={landing.submitLabel}
                    guestLabel={landing.guestLabel}
                    guestOptions={landing.guestOptions}
                  />
                </div>
              ) : event.bookStayHref ? (
                <div className="rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-sm md:p-8">
                  <h3 className="font-display text-2xl text-neutral-900">Book your stay</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    Choose your check-in date, number of nights and room (Luxury room or Himalaya Luxury Villa).
                  </p>
                  <Link
                    href={event.bookStayHref}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#1c1914] px-5 py-3 text-sm font-semibold text-white hover:bg-black"
                  >
                    Check availability
                  </Link>
                  <a
                    href={enquiryUrl}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#c9a55b] px-5 py-3 text-sm font-semibold text-[#1b261b] hover:bg-[#ebd59f]"
                  >
                    WhatsApp {SITE_CONTACT.phoneDisplay}
                  </a>
                </div>
              ) : (
                <div>
                  <EventQuoteForm />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {landing && event.cta && (
        <section className="bg-[#1c1914] py-16 text-white md:py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-display text-3xl md:text-4xl">{event.cta.heading}</h2>
            <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">{event.cta.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#quote"
                className="inline-block rounded-md bg-[#c9a55b] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1b1407] transition hover:bg-[#b8934a]"
              >
                Check My Date
              </a>
              <a
                href={enquiryUrl}
                className="inline-block rounded-md border border-white/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-neutral-900"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Answers to the questions we are asked most often before an enquiry.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <EventFAQs faqs={event.faqs} />
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Related Events
            </h2>
            <p className="text-gray-600">
              Explore more experiences from the same collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(eventDetails)
              .filter(([eventSlug, details]) => details.category === event.category && eventSlug !== slug && !isLegacyRedirectSource(`/events/${eventSlug}`))
              .slice(0, 3)
              .map(([slug, details]) => (
                <Link
                  key={slug}
                  href={`/events/${slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#eadfcd] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(40,30,15,0.12)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={details.image}
                      alt={details.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7b3a] backdrop-blur">
                      {details.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl text-neutral-900 transition-colors group-hover:text-[#9a7b3a]">
                      {details.h1 ?? details.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
                      {details.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a7b3a] transition-all group-hover:gap-2.5">
                      Explore <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {eventGuides}
      </div>
      <aside aria-label="Request a quote" className="hidden border-l border-[#eadfcd] bg-white px-6 lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto py-8">
          {landing ? (
            <EventLeadForm
              id="inquiry-form-desktop"
              source={`event-sidebar-${landing.formKey}`}
              eventLabel={landing.eventLabel}
              variant="section"
              heading="Get Your Quote"
              subheading="Date, numbers and anything you have in mind. We reply with availability and one clear quote."
              submitLabel={landing.submitLabel}
              guestLabel={landing.guestLabel}
              guestOptions={landing.guestOptions}
            />
          ) : event.bookStayHref ? (
            <div className="rounded-2xl border border-[#eadfcd] bg-white p-6 shadow-sm">
              <h3 className="font-display text-2xl text-neutral-900">Book your stay</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Choose your check-in date, number of nights and room (Luxury room or Himalaya Luxury Villa).
              </p>
              <Link
                href={event.bookStayHref}
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#1c1914] px-5 py-3 text-sm font-semibold text-white hover:bg-black"
              >
                Check availability
              </Link>
              <a
                href={enquiryUrl}
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#c9a55b] px-5 py-3 text-sm font-semibold text-[#1b261b] hover:bg-[#ebd59f]"
              >
                WhatsApp {SITE_CONTACT.phoneDisplay}
              </a>
            </div>
          ) : (
            <EventQuoteForm id="inquiry-desktop" />
          )}
        </div>
      </aside>
      </div>
      <Footer />
      {landing && <EventMobileCtaBar eventLabel={landing.eventLabel} />}
    </div>
  );
}
