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
import { featuredGuides, guideHubPath } from "@/lib/guides";
import { isLegacyRedirectSource } from "@/lib/seo/legacy-redirects";
import { withEditedPageSeo } from "@/lib/erp-edits";
import CmsRoute, { cmsRouteMetadata } from "@/components/cms/CmsRoute";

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
  metaDescription?: string;
  capacity?: string;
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
    paragraphs?: string[];
    /** Paragraphs rendered AFTER the bullet list. */
    paragraphsAfter?: string[];
    bullets?: string[];
    table?: { headers: string[]; rows: string[][] };
  }[];
  intro?: string[];
  /** Inline internal links inside intro paragraphs (blogs-style). */
  introLinks?: { paragraph: number; text: string; href: string }[];
  whyChoose?: { title: string; text: string }[];
  venues?: { name: string; description: string }[];
  /** Long-form setting/location copy rendered on the Nikkah page. */
  venueGuide?: { heading: string; paragraphs: string[] }[];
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
    heroText: string;
    heroPoints: string[];
    /** Inquiry `source` + GA4 `form` param prefix, e.g. "valima" → event-hero-valima / event-section-valima. */
    formKey: string;
    formHeading: string;
    formSubheading: string;
    submitLabel?: string;
    guestLabel?: string;
    guestOptions?: string[];
    facts: { value: string; label: string }[];
    highlightsKicker: string;
    highlightsHeading: string;
    highlights: { title: string; text: string }[];
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}> = {
  "nikah-wedding-reception": {
    title: "Nikkah & Wedding Reception Venue - Himalaya Villas & Resorts",
    description: "Sacred Nikkah ceremonies and elegant wedding receptions in Bhurban, Murree.",
    longDescription:
      "Host your Nikkah & wedding reception at Himalaya Villas & Resorts. Halal catering, elegant halls & lawns, expert event planning. Book your date today!",
    features: [
      "Venue rental for your chosen hall or lawn",
      "Basic stage and seating setup",
      "Sound system for the Nikkah khutbah, vows, and speeches",
      "In-house catering menu options (halal-certified)",
      "Event coordination staff on the day",
      "Standard décor package, with upgrades available",
      "Parking and guest assistance",
    ],
    image: "/assets/nikah-hero-night.png",
    category: "Weddings & Ceremonies",
    intro: [
      "A Nikkah marks the start of a new life together — a moment of faith, family, and celebration. At Himalaya Villas & Resorts, we've hosted Nikkah ceremonies and wedding receptions for couples who wanted their day to feel warm and personal, not just well-organized.",
      "Whether you're planning a small Nikkah with close family or a large wedding reception with hundreds of guests, our team is with you every step of the way — from your first enquiry to the last goodbye.",
    ],
    whyChoose: [
      {
        title: "A venue built for both intimacy and scale",
        text: "The estate is booked for one celebration at a time. Most Nikkah gatherings are planned for about 20 to 120 guests, using the hall, the lawn, or both.",
      },
      {
        title: "In-house catering with halal-certified kitchens",
        text: "Food is central to any Nikkah gathering. Our culinary team prepares traditional and continental menus in fully halal-certified kitchens, with tasting sessions available before you finalize your menu.",
      },
      {
        title: "Dedicated event coordination",
        text: "A single point of contact manages your booking — from décor and seating to sound system checks for the Nikkah khutbah (sermon) and vow exchange.",
      },
      {
        title: "Flexible spaces for every part of the day",
        text: "Many families host the Nikkah, a separate Walima or reception, and a Mehndi or Baraat, all within the same property — saving on logistics and guest travel.",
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
          "Our largest indoor space, suited for Nikkah ceremonies combined with a reception dinner. Climate-controlled, with a raised stage area for the couple and adjustable lighting for both the religious ceremony and the celebratory portion of the evening.",
      },
      {
        name: "Garden Lawn",
        description:
          "For families who prefer an open-air Nikkah under string lights or daytime shade, our landscaped lawn offers a scenic backdrop with the flexibility to add a marquee for weather protection.",
      },
      {
        name: "Private Hall (Intimate Nikkah)",
        description:
          "For smaller Nikkah ceremonies — close family, a handful of witnesses, and simple refreshments — this space offers a quieter, more personal setting without the cost of a full banquet hall booking.",
      },
    ],
    venueGuide: [
      {
        heading: "Your Nikah Ceremony in Murree, Planned with Care",
        paragraphs: [
          "A Nikah ceremony is, above all, a moment of faith. Our team prepares a calm, dignified setting for the Qazi, the witnesses, and your closest family, with seating, sound, and lighting arranged so every word of the khutbah is heard. For couples who want a small venue for Nikah with only immediate family, the Private Hall offers a quiet, personal space, while for larger gatherings the whole estate becomes an event space for Nikah and celebration alike.",
          "As one of the few halal wedding venues in the hills with fully halal-certified in-house kitchens, we understand what Muslim wedding venues need to get right: respect for prayer times, separate seating for men and women where families request it, and menus every guest can trust.",
        ],
      },
      {
        heading: "A Wedding Venue in Murree Shaped Around Your Family",
        paragraphs: [
          "Rather than a conventional shadi hall in Murree, Himalaya Villas & Resorts is a hillside estate in Bhurban that hosts one celebration at a time. Among wedding venues in Bhurban, that exclusivity is what families notice first: no shared lobbies, no overlapping events, and a team focused entirely on your day.",
          "You get the intimacy of a private villa wedding with the service standards of a five-star property — a luxury wedding experience without the stiffness of a ballroom. Compared with most luxury wedding venues, guests here also have somewhere to stay: our luxury wedding villas sit steps from the lawn and hall, so elders and out-of-town relatives never have to travel between functions.",
        ],
      },
      {
        heading: "Outdoor Ceremonies Among the Pines",
        paragraphs: [
          "For couples who prefer nature wedding venues over hotel banquet rooms, the estate offers landscaped lawns framed by pine forest and the surrounding hills. An outdoor wedding here feels unhurried — a Nikkah in the afternoon light, followed by dinner under string lights as the valley cools.",
          "Unlike many outdoor wedding venues, we plan every open-air event with a covered indoor backup, which matters in the Murree hills. That planning is why the estate is regularly shortlisted among the most scenic outdoor wedding places near Islamabad, and why our Garden Lawn has become a lawn wedding venue Murree couples book well in advance.",
          "With uninterrupted ridge views from the stage, it is a wedding venue with mountain view Pakistan families talk about long after the last guest has left — and a rare outdoor wedding venue Pakistan couples can pair with on-site accommodation.",
        ],
      },
      {
        heading: "Why Families Choose the Hills for Their Wedding",
        paragraphs: [
          "For a destination wedding Murree offers something the city cannot: cool evenings, a calm private estate, and a backdrop no décor team can recreate. Few places capture the charm of a hill station wedding Pakistan-style quite like Bhurban, and for couples comparing destination wedding Pakistan options, the short drive from Islamabad keeps travel easy for every generation.",
          "It is one of the best-loved settings for a mountain wedding Pakistan has to offer, and one of the most romantic wedding venues in the region for an evening Nikkah. Unlike a typical resort wedding Murree hotels arrange alongside other guests, the estate is yours alone — a private villa wedding Murree visitors rarely get to experience, and one of the few truly private wedding venues in the hills.",
        ],
      },
      {
        heading: "One Estate for the Whole Wedding Week",
        paragraphs: [
          "If you are looking for a Murree resort for wedding functions spread across several days, the same property can host your Dholki, Mehndi, Nikkah, Baraat, and Walima. The lawn doubles as a mehndi venue Murree families love for its colour and open space, while the Private Hall suits couples comparing small wedding venues for an intimate Nikkah with close family.",
        ],
      },
      {
        heading: "Built Around Every Wedding Tradition",
        paragraphs: [
          "A Pakistani wedding rarely fits into a single evening, and our spaces are planned with that in mind. Compared with most Pakistani wedding venues, the estate lets you keep the Nikah, the Mehndi, and the reception in one place, with guest rooms on site. It has become a Nikah venue Murree families recommend to one another, and a natural choice for a valima venue Murree guests can reach easily from Islamabad and Rawalpindi.",
          "Increasingly, we are the venue Nikah couples from the twin cities choose when they want the ceremony and the celebration to feel unhurried, personal, and free of the rush of a city banquet hall.",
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
          "Finalize décor, confirm the Nazim/Imam or Qazi who will conduct the Nikkah, and share your seating plan with our coordinator.",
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
        question: "How many guests can Himalaya Villas & Resorts accommodate for a Nikkah?",
        answer:
          "Most Nikkah gatherings are planned for about 20 to 120 guests. The indoor and lawn limit for your date is confirmed in the quote.",
      },
      {
        question: "Is the food served at Nikkah events halal?",
        answer:
          "Yes. All catering is prepared in-house in our halal-certified kitchens, covering both traditional South Asian dishes and continental options.",
      },
      {
        question: "Can we host the Nikkah and reception on the same day?",
        answer:
          "Yes, many families combine the Nikkah and Walima reception in one evening using our banquet hall, with the space reconfigured between the two segments.",
      },
      {
        question: "Do you allow outside caterers or decorators?",
        answer:
          "We offer full in-house catering and décor teams, and can also accommodate approved outside vendors — ask our events team about our vendor policy.",
      },
      {
        question: "How far in advance should we book?",
        answer:
          "We recommend booking 3–6 months ahead for wedding season dates, though smaller Nikkah ceremonies can sometimes be arranged with shorter notice depending on availability.",
      },
      {
        question: "We were searching for a Nikah venue Islamabad outdoor — is Bhurban a practical alternative?",
        answer:
          "Yes. Bhurban is a short drive from Islamabad, and the estate offers lawn and terrace spaces with cooler weather, wide hill views, and far more privacy than most city venues, plus on-site rooms for guests who prefer to stay overnight.",
      },
      {
        question: "What determines the wedding in Murree price at Himalaya Villas & Resorts?",
        answer:
          "Pricing depends on your date, guest count, the spaces you book (hall, lawn, or both), the catering menu, and any décor upgrades. Weekends and peak season book fastest. Share your details through the quote form and our events team will send an itemized quotation.",
      },
      {
        question: "Is accommodation available for out-of-town guests?",
        answer:
          "Yes, guests can book rooms directly at Himalaya Villas & Resorts, making it convenient for families traveling from other cities.",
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
  h1: "Walima (Valima) Wedding Venue in Murree",
  description:
    "Walima wedding in Murree with a view: private mountain venue, indoor & outdoor setups, villa accommodation and custom packages. Check dates & get a quote.",
  metaTitle:  "Walima Wedding in Murree | Mountain Venue & Packages | Himalaya Villas",
  metaDescription:
    "Walima wedding in Murree with a view: private mountain venue, indoor & outdoor setups, villa accommodation and custom packages. Check dates & get a quote.",
  longDescription:
    "A Walima is the wedding reception hosted by the groom's family. It is a time to thank relatives and friends and to celebrate the marriage over a shared meal. Most families in Pakistan hold it at a banquet hall in the city. A growing number now choose the mountains instead, for the cool air, the pine forest and photographs no hall can match. At Himalaya Villas & Resorts, we host Walima and Valima weddings in the Murree Hills as a private, full-stay event. Your family, your guests and your celebration share one property, with no other event running beside you.",
  features: [
    "Private use of the estate: no other event on your date",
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
    heroText:
      "Host your Walima on a private estate in the pine forest, with mountain views for the photographs, a Pakistani wedding dinner and villa rooms for the family. Two hours from Islamabad, with no other event on your date.",
    heroPoints: [
      "Private estate: no other wedding on your date",
      "Indoor hall and mountain-view lawn",
      "Pakistani wedding menu, quoted for your guests",
      "Villas on site, so no late drive down the hill"
    ],
    formKey: "valima",
    formHeading: "Check Your Walima Date",
    formSubheading: "Tell us your date and guest count. Our events team replies with availability and a quote, usually the same day.",
    facts: [
      { value: "1 event", label: "per day, never shared" },
      { value: "20 – 120", label: "guests, indoor or lawn" },
      { value: "12 villas", label: "for the families to stay" },
      { value: "~2 hrs", label: "by road from Islamabad" }
    ],
    highlightsKicker: "Why families choose us",
    highlightsHeading: "A Walima that feels like a family occasion, not a hall booking",
    highlights: [
      { title: "The estate is yours for the day", text: "We host one celebration at a time. Your guests, your stage and your dinner, with no other wedding party arriving next door." },
      { title: "The mountains do the decorating", text: "Pine forest and open sky give you a backdrop no banquet hall can match, so the stage needs less styling to look beautiful on camera." },
      { title: "A proper Pakistani wedding dinner", text: "Karahi, biryani, BBQ and desserts, set for your guest count in the quote, with live stations and heated service for cool mountain evenings." },
      { title: "Family stays on the property", text: "Villa rooms mean the families can get ready on site, elderly relatives can rest before the reception, and nobody drives the hill road at night." },
      { title: "An indoor plan for every outdoor plan", text: "Mountain weather changes quickly. Every lawn Walima is planned with an indoor or covered backup, and a weather decision deadline agreed with you." },
      { title: "One coordinator, start to finish", text: "A single point of contact handles the menu, seating, décor, rooms and arrival timing, so the family can be hosts rather than managers." }
    ]
  },
  category: "Weddings & Ceremonies",
  capacity: "About 20 to 120 guests. Multiple groups and families can stay at the same time. The indoor and lawn limit is confirmed with the date.",
  location: "Himalaya Villas & Resorts, near Bhurban, Murree Hills",
  priceFrom: "Quoted for the event. There is no catalogue price.",
  sections: [
    {
      heading: "Why Choose Murree for a Walima",
      paragraphs: [
        "Murree suits Walima receptions for practical reasons as well as scenic ones.",
        "Travel is manageable. Murree is roughly 60 to 70 km from Islamabad, and the drive typically takes about two hours depending on traffic and the route. Guests from Islamabad and Rawalpindi can arrive for the afternoon or evening and return the same night, or stay over.",
        "The setting does the decorating. Pine forest and mountain views mean the venue needs less styling to look good on camera.",
        "The climate is cooler. Summer Walimas are much more comfortable here than in the plains, which matters for elderly guests and for guests in formal clothes.",
        "It works as a family trip. Many families turn the Walima into a two-day gathering, with arrival and settling in one day and the reception the next."
      ]
    },
    {
      heading: "Our Walima Venue",
      paragraphs: [
        "Himalaya Villas is a private villa estate at Mohra Iswal near Kashmiri Bazar, Bhurban, about 60 km from Islamabad."
      ],
      bullets: [
        "A private wedding space surrounded by pine forest and mountain views",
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
      "A Walima works best when the setting supports the celebration instead of competing with it. If you would like to see the property, check dates or discuss a package, contact the Himalaya Villas & Resorts team, and we will help you plan around your guest list, season and budget.",
    whatsapp: "+92 304 567 9000"
  },
  faqs: [
    {
      question: "What is the difference between Walima and Valima?",
      answer:
        "They are two spellings of the same word for the wedding reception hosted by the groom's family. Walima is closer to the Arabic pronunciation, while Valima is common in Pakistan and India."
    },
    {
      question: "What makes a Valima at Himalaya Villas different from a city banquet hall?",
      answer:
        "The estate hosts one celebration at a time, so there is no other wedding party beside yours. You get a mountain and pine-forest backdrop, indoor and lawn options, and villa rooms so the families can stay on the property instead of driving back at night."
    },
    {
      question: "Can we hold the Nikah and the Walima at the same venue?",
      answer:
        "Yes. Many families hold the Nikah and the Walima here on the same day or on consecutive days, with guests staying in the villas in between. Tell us the order of events when you enquire and the coordinator will plan the room changes and timings around it."
    },
    {
      question: "How many guests can you host for a Walima?",
      answer:
        "About 20 to 120 guests. The indoor and lawn limit for your date is confirmed in the quote."
    },
    {
      question: "Can we hold the Walima outdoors?",
      answer:
        "Yes, in suitable weather. We recommend always having an indoor or covered backup, since mountain weather can change within hours."
    },
    {
      question: "What food is served at a Valima?",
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
        "Yes. The estate has twelve villas. How many guests can stay depends on which villas are booked with the event."
    },
    {
      question: "Is Murree suitable for a winter Walima?",
      answer:
        "Yes, with planning. Use the indoor arrangement, arrange heating, and ask guests to travel earlier in the day because of possible snow or road delays."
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
      "Himalaya Villas & Resorts is a premier engagement ceremony venue in Bhurban, Murree, offering families a private, scenic, and fully managed setting for their ring ceremony. Surrounded by cedar forests and panoramic Himalayan views, our estate creates a beautiful and peaceful atmosphere for celebrating this special family occasion. Whether you are planning an intimate gathering or a larger celebration, our elegant halls, spacious villas, and outdoor spaces offer the kind of flexibility few engagement party venues can match, with options for different guest counts and event styles.",
      "We make your engagement celebration easy with support for venue setup, seating, decor, accommodation, and event management. Choose a hall or villa based on your guest count, space, and budget. With scenic mountain views, comfortable facilities, and professional service, Himalaya Villas & Resorts is an ideal setting for a memorable ring ceremony in Bhurban, Murree.",
      "What you get with an engagement ceremony at Himalaya Villas:",
    ],
    introLinks: [
      {
        paragraph: 1,
        text: "Himalaya Villas & Resorts",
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
        answer: "No, it's booked separately from PKR 16,500/night. You can bundle it with your hall booking or book only the venue."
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
    h1: "Luxury Corporate Retreat in Bhurban, Murree",
    description: "Team offsites with private villas, meeting space, and guided activities in the hills.",
    longDescription: "Private corporate retreats in Bhurban, Murree: villas, a meeting room, all meals and team activities, under two hours from Islamabad. Multiple groups and families can stay at the same time. Get a quote.",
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
      heroText:
        "Take your team out of the office to a private estate in the pine forest. Villas, a meeting room, all meals and team activities in one booking, under two hours from Islamabad.",
      heroPoints: [
        "Exclusive use of the estate for your team",
        "Villas, meeting room and meals in one quote",
        "Trails, bonfires and lawn team challenges",
        "Under 2 hours by road from Islamabad",
      ],
      formKey: "corporate-retreat",
      formHeading: "Plan Your Team Retreat",
      formSubheading: "Share your dates and team size. We will send availability and one clear proposal for your team to approve.",
      submitLabel: "Check Availability & Price",
      guestLabel: "Team size",
      guestOptions: ["Up to 15", "15 – 30", "30 – 50", "50 – 80", "80+", "Not sure yet"],
      facts: [
        { value: "1 group", label: "at a time, fully private" },
        { value: "10 – 50", label: "people, a typical team" },
        { value: "12 villas", label: "for overnight stays" },
        { value: "~2 hrs", label: "by road from Islamabad" },
      ],
      highlightsKicker: "Why Himalaya Villas",
      highlightsHeading: "Why teams come to the hills, and come back",
      highlights: [
        { title: "Room for more than one group", text: "Multiple groups and families can stay at the same time, with private villas so your sessions, meals and evenings stay free of distractions." },
        { title: "Work and downtime in one place", text: "Move from a morning workshop to a forest walk without getting back in the car. The meeting room and villas are on the same property." },
        { title: "Meals handled in-house", text: "Breakfast, working lunches, tea breaks and a team dinner by the bonfire, planned around your agenda and your team's dietary needs." },
        { title: "Rooms for the whole team", text: "Villa accommodation keeps everyone together overnight, which is where much of the real team bonding happens." },
        { title: "One proposal for the whole retreat", text: "Accommodation, meeting space, meals and activities are quoted together, so your finance or admin team gets one clear figure to approve." },
        { title: "Activities built around your goals", text: "Guided trails, problem-solving challenges, bonfire discussions and cooking sessions, mixed with free time for real conversation." },
      ],
    },
    cta: {
      heading: "Plan Your Team's Retreat in the Hills",
      body: "Tell us your dates, team size and what you want the retreat to achieve. Our coordinator will put together a schedule and a single proposal covering villas, meeting space, meals and activities.",
      whatsapp: "+92 304 567 9000",
    },
    intro: [
      "Himalaya Villas & Resorts gives your team a private estate in Bhurban for a corporate retreat that balances focused work with real time away from the office. Set among pine forest a short drive from Islamabad, multiple groups and families can stay at the same time, with private villas giving your team its own space for sessions, meals, and evenings.",
      "Whether you are planning a two-day company offsite for a leadership group or a longer corporate offsite with the whole department, our team handles accommodation, meeting setup, catering, and activities under a single booking. For organisations comparing the best corporate retreat locations in the north, the combination of privacy, mountain air, and easy access is what sets Bhurban apart.",
    ],
    sections: [
      {
        heading: "Why the Hills Work for Your Team",
        paragraphs: [
          "A corporate retreat Murree hosts feels different from a hotel conference: there are no shared lobbies, no outside guests, and no city noise between sessions. Among corporate retreat venues in the region, the estate stands out for pairing a working meeting space with private villas, so your team can move from a morning workshop to a forest walk without getting back in the car.",
          "For HR and admin teams shortlisting corporate retreat locations, Bhurban offers cool summers, quiet surroundings, and a setting that encourages people to switch off their screens. It is equally suited to staff retreats that reward a whole department and to executive retreats where a smaller leadership group needs room to think.",
        ],
      },
      {
        heading: "Team Building Activities and Programmes",
        paragraphs: [
          "Our corporate team building programmes are designed around your goals rather than a fixed script. Popular corporate team building activities include:",
        ],
        bullets: [
          "Guided forest trails and problem-solving challenges",
          "Bonfire evenings with facilitated team discussions",
          "Outdoor games and group challenges on the lawn",
          "Cooking sessions with our in-house chefs",
          "Workshop and strategy blocks in the meeting room",
        ],
        paragraphsAfter: [
          "Every plan blends company team building activities with free time, because the best team building activities for work retreat schedules leave room for informal conversation as well as structured sessions. Many of our corporate retreat activities run outdoors, which is why companies looking for the kind of team building activities Pakistan offers in a natural setting often choose Bhurban.",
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
        ],
      },
      {
        heading: "Getting Here from Islamabad and Beyond",
        paragraphs: [
          "For teams based in the capital, this is a practical company retreat Islamabad offices can reach by road in under two hours, with no flights or long transfers. Groups from Lahore and Karachi usually fly into Islamabad and continue by road, which makes Bhurban a convenient base for a nationwide corporate retreat Pakistan teams can attend together.",
          "Whether you call it a corporate trip Murree weekend or a formal team retreat Bhurban programme, our coordinator will build the schedule around your objectives, headcount, and budget.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many people can join a company retreat at Himalaya Villas?",
        answer: "Most groups are between 10 and 50 people, with villa arrangements and activities scaled to your headcount. Multiple groups and families can stay at the same time.",
      },
      {
        question: "What makes Bhurban one of the better company retreat locations near Islamabad?",
        answer: "Its cooler climate, forest setting, and short drive from the capital. A corporate offsite Murree-side gives your team a genuine change of scene without losing a full day to travel.",
      },
      {
        question: "Which activities work best for team building Murree programmes?",
        answer: "Guided trails, outdoor challenges, bonfire sessions, and cooking activities are the most popular. We tailor each team building retreat to your goals, whether that is collaboration, leadership development, or simply rewarding your people.",
      },
      {
        question: "How do you compare with other company retreat venues?",
        answer: "Most venues offer either good meeting space or a great setting. We combine both, with private villas, in-house catering, and an events team that cares about corporate team bonding as much as logistics.",
      },
      {
        question: "Can you host a senior-level executive retreat Pakistan leadership teams would expect?",
        answer: "Yes. Smaller leadership groups can book private villas with dedicated meeting space, discreet service, and a tailored agenda for a focused, comfortable offsite.",
      },
      {
        question: "What equipment does the meeting room have?",
        answer: "The meeting room is set up for presentations. Tell us what your sessions need, such as a screen, microphones, video calls or flip charts, and the proposal confirms exactly what is in place for your dates.",
      },
      {
        question: "How is a corporate retreat priced?",
        answer: "Each retreat is quoted for the group. The proposal covers villas, meeting space, meals and activities based on your dates, team size and programme, so there are no catalogue rates. Send your dates and headcount through the form for availability and a proposal.",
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
      "Recognising your team's achievements deserves an evening that feels special. Himalaya Villas & Resorts hosts award ceremonies and gala nights on a private hillside estate in Bhurban, with a dedicated stage, refined dining, and a coordination team that keeps the programme running to time.",
      "Whether it is a formal corporate dinner for senior leadership or a celebratory annual company party for the whole team, the estate is booked for one organisation at a time, so the evening belongs entirely to your guests.",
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
          "As a corporate dinner venue, the estate offers something city hotels rarely can: mountain air, complete privacy, and guest villas for those who would rather stay overnight than drive back late. Unlike most banquet halls for corporate events, the evening can begin with welcome refreshments on the lawn before moving indoors for dinner and the awards.",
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
      "Himalaya Villas & Resorts offers a private conference venue in the hills of Bhurban, a short drive from Islamabad. Booked for one organisation at a time, the estate gives your delegates a calm, distraction-free setting, with comfortable villa rooms just steps away from the sessions.",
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
    intro: [
      "Some birthdays deserve more than a dinner reservation. Himalaya Villas & Resorts hosts milestone celebrations — a 30th, 40th, or 50th, a parent's 60th, or a child's first birthday — on a private hillside estate in Bhurban, where your family and friends have the space entirely to themselves.",
      "Unlike crowded birthday party places in the city, the estate is booked for one celebration at a time, with a lawn, an indoor hall, and villas for guests who want to stay the night.",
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
        question: "How are you different from other birthday party venues?",
        answer: "Most venues offer a room for a few hours. Here you get a private estate, in-house catering and décor, and villas on site, so the celebration can continue over a whole weekend.",
      },
      {
        question: "What birthday themes do you offer?",
        answer: "We offer themes for all ages including princess parties, superhero themes, vintage celebrations, and elegant adult birthday themes. All themes are fully customizable."
      },
      {
        question: "How many guests can attend birthday celebrations?",
        answer: "Our birthday venues on the estate — the lawn, the indoor hall, and the Private Hall — suit around 20 to 100 guests depending on the package, from intimate gatherings to larger celebrations."
      },
      {
        question: "Do you provide birthday cakes and decorations?",
        answer: "Yes, we include custom birthday cakes, themed decorations, balloons, and party favors. All decorations are tailored to your chosen theme."
      },
      {
        question: "What entertainment options are available for birthday parties?",
        answer: "We offer magicians, face painters, DJs, live bands, and character performers. Entertainment is selected based on age group and preferences."
      }
    ]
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
    intro: [
      "Eid is when families come together, and few settings make that easier than a private estate in the hills. Himalaya Villas & Resorts hosts Eid gatherings and family reunions in Bhurban, with spacious villas, family-style catering, and a team that looks after the details so everyone can simply enjoy being together.",
      "From an intimate Eid party with close relatives to a full weekend reunion across several villas, the estate is booked for one family group at a time.",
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
        question: "How many family members can stay in the villas for Eid?",
        answer: "Our villas can accommodate 8-20 family members depending on the villa size. We offer multiple interconnected villas for larger families."
      },
      {
        question: "What special Eid arrangements do you provide?",
        answer: "We provide Eid prayer arrangements, special festive decorations, traditional Eid meals, and gift exchange setups for the entire family."
      },
      {
        question: "Can you accommodate multi-generational family reunions?",
        answer: "Yes, our facilities are designed for all ages with accessible rooms, quiet areas for elderly family members, and activity spaces for children."
      },
      {
        question: "What catering options are available for Eid gatherings?",
        answer: "We offer traditional Eid feasts including biryani, karahi, sweets, and special Eid dishes. All meals can be customized to family preferences."
      }
    ]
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
      "Graduation marks years of hard work, and it deserves a celebration to match. Himalaya Villas & Resorts hosts graduation parties on a private hillside estate in Bhurban, where graduates, families, and friends can celebrate together in calm mountain surroundings.",
      "Unlike busy party venues in the city, the estate hosts one celebration at a time, so your guests enjoy the lawn, the hall, and the views without sharing them with strangers.",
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
          "For close family and a few classmates, the Private Hall and villa lounges are among the most comfortable small party venues in the region. For bigger celebrations, the whole estate works as one of the more spacious party event venues near the capital, hosting up to 150 guests.",
          "Because the estate is booked exclusively, it also serves as one of the most relaxed private party venues for families who want the day to feel personal rather than public.",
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
    description: "Dignified events for honoring long professional journeys.",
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
    description: "Warm and memorable setups for meaningful goodbyes.",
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
    description: "High-demand evening add-on for guests and families.",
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
    description: "Scenic nature experiences for groups and couples.",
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
    description: "Personalized dining themes and curated food journeys.",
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
        answer: "We offer rock climbing, zip-lining, hiking, mountain biking, and water sports. All activities are supervised by certified instructors."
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
  "spa-relaxation-escapes": {
    title: "Spa & Relaxation Escapes",
    description: "Rejuvenating body and mind with holistic comfort.",
    longDescription: "Rejuvenate your body and mind with our spa and relaxation escapes. Experience holistic comfort through professional spa treatments and wellness therapies.",
    features: [
      "In-villa relaxation for the group in residence",
      "A quiet lawn and villa setting",
      "Meal times arranged with the stay",
      "One group on the estate at a time",
      "Fitness camps and healing courses are not a standing service",
      "Ask in the enquiry if you want an outside therapist"
    ],
    image: "/assets/amenities-interior-real.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What spa treatments are available?",
        answer: "We offer massages, facials, body treatments, hydrotherapy, and wellness consultations. All treatments use organic and natural products."
      },
      {
        question: "Are spa therapists certified and experienced?",
        answer: "Yes, all our therapists are certified professionals with extensive experience in various massage and wellness techniques."
      },
      {
        question: "How long are spa treatment sessions?",
        answer: "Treatments range from 30-minute express sessions to 2-hour comprehensive treatments. We also offer half-day and full-day spa packages."
      },
      {
        question: "Can spa treatments be customized for specific needs?",
        answer: "Absolutely! Our therapists customize treatments based on your preferences, health conditions, and wellness goals."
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
        answer: "Our fitness camps include yoga, strength training, cardio workouts, hiking, swimming, and group fitness classes suitable for all levels."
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
    title: "Holistic Healing Programs",
    description: "Balanced healing experiences for stress-free recovery.",
    longDescription: "Experience balanced healing with our holistic programs. Designed for stress-free recovery through integrated wellness approaches and natural therapies.",
    features: [
      "Holistic therapy sessions",
      "Natural healing methods",
      "Stress management techniques",
      "Energy balancing practices",
      "Nutritional counseling",
      "Mind-body integration"
    ],
    image: "/assets/philosophy-interior.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What holistic healing modalities do you offer?",
        answer: "We offer Reiki, acupuncture, aromatherapy, sound healing, crystal therapy, and energy balancing sessions with certified practitioners."
      },
      {
        question: "Are holistic healing practitioners certified?",
        answer: "Yes, all our practitioners are certified and experienced in their respective modalities. They maintain professional standards and ethics."
      },
      {
        question: "How many sessions are recommended for optimal results?",
        answer: "We recommend initial assessment followed by 3-5 sessions for most conditions. Chronic issues may require longer treatment plans."
      },
      {
        question: "Can holistic healing be combined with conventional medicine?",
        answer: "Yes, our holistic programs complement conventional medicine. We encourage consulting with healthcare providers for integrated care."
      }
    ]
  },
  "luxury-honeymoon-packages": {
    title: "Luxury Honeymoon Packages",
    description: "Private and romantic stays with premium amenities.",
    longDescription: "Celebrate your new beginning with our luxury honeymoon packages. Enjoy private and romantic stays with premium amenities in the most beautiful mountain settings.",
    features: [
      "Private villa accommodations",
      "Romantic decor setup",
      "Couples spa treatments",
      "Private dining experiences",
      "Romantic excursions",
      "Butler service available"
    ],
    image: "/assets/villa-honeymoon-real.jpg",
    category: "Wellness & Retreats",
    faqs: [
      {
        question: "What is included in the luxury honeymoon package?",
        answer: "Our package includes private villa, couples spa treatments, romantic dinners, sunset activities, a welcome cake and mocktails, and personalized butler service."
      },
      {
        question: "Can honeymoon packages be customized?",
        answer: "Yes, we customize every aspect including activities, dining preferences, decorations, and special surprises based on the couple's preferences."
      },
      {
        question: "What romantic activities are available for honeymooners?",
        answer: "We offer private dinners, couples massages, sunset cruises, stargazing nights, and adventure activities designed for couples."
      },
      {
        question: "How long are honeymoon packages?",
        answer: "Packages range from 3 nights to 2 weeks. We recommend minimum 5 nights to fully enjoy all the romantic experiences and relaxation."
      }
    ]
  }
};

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = eventDetails[slug];
  
  if (!event) {
    return createPageMetadata({
      title: "Event Not Found | Himalaya Villas & Resort",
      description: "The requested event could not be found.",
      path: `/events/${slug}`,
    });
  }

  return createPageMetadata({
    title: event.metaTitle ?? event.title,
    description: event.metaDescription ?? event.longDescription,
    path: `/events/${slug}`,
    keywords: [event.title, event.category, "Himalaya Villas", "Bhurban", "Murree", "Nikkah venue"],
    ogImage: event.image,
    appendSiteBrand: false,
  });
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  if (!eventDetails[slug]) return cmsRouteMetadata(`/events/${slug.toLowerCase()}`);
  return withEditedPageSeo(`/events/${slug}`, await baseMetadata(props));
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
        : "Multiple groups and families can stay at the same time. Most gatherings are planned for about 20 to 120 guests. The indoor and lawn limit for the date is confirmed in the quote.";
  const seasonalLimits = [
    "May to September: mild days and cool evenings. July and August can bring heavy rain, so an outdoor plan needs an indoor backup.",
    "October and November: clear days and cold evenings. Plan heating after sunset.",
    "December to February: hold the gathering indoors. Snow can slow the road, so ask guests to travel earlier in the day.",
    "March and April: the weather changes quickly. Keep a backup plan.",
  ];
  const enquiryUrl = `${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    `Event enquiry: ${event.title}. Date, guest count, and indoor or outdoor preference.`,
  )}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: event.title,
    serviceType: event.category,
    description: event.longDescription,
    image: absoluteUrl(event.image),
    url: absoluteUrl(`/events/${slug}`),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Bhurban, Murree, Pakistan",
    },
  };

  const eventGuides = (
    <RelatedGuides
      heading="Planning guides"
      guides={featuredGuides(["events-and-celebrations"], slug)}
      hub={{ href: guideHubPath("events-and-celebrations"), title: "Events and Celebrations" }}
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
        <JsonLd items={[{ id: `event-${slug}`, data: jsonLd }]} />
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
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{landing.heroText}</p>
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
                      <p className="relative mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{item.text}</p>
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
                  {event.description}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2">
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
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">Capacity</h3>
                    <p className="text-gray-600 leading-relaxed">{capacity}</p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-neutral-900 mb-3">Facilities</h3>
                    <p className="text-gray-600 leading-relaxed">
                      The gathering uses the villa estate at Mohra Iswal, Bhurban: the lawn, indoor space, villa rooms for guests who stay, and in-house coordination. Sound, décor and catering are confirmed in the quote rather than sold as a fixed package.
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
                      Send the date, guest count and whether you want the lawn or an indoor setup. The price is quoted for that event. This page does not publish a catalogue rate.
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
                      <p key={pindex} className="text-gray-600 leading-relaxed mb-4">{paragraph}</p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 mb-4">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-gray-700">
                            <div className="w-6 h-6 rounded-full bg-[#c9a55b] flex items-center justify-center shrink-0 mt-0.5">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.paragraphsAfter?.map((paragraph, pindex) => (
                      <p key={`after-${pindex}`} className="text-gray-600 leading-relaxed mb-4">{paragraph}</p>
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

            {/* Right Sidebar - Form */}
            <div className="lg:col-span-1">
              {landing ? (
                <div className="lg:sticky lg:top-24">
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
              ) : (
                <EventQuoteForm />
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
      <Footer />
      {landing && <EventMobileCtaBar eventLabel={landing.eventLabel} />}
    </div>
  );
}
