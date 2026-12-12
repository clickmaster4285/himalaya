/**
 * Gallery page content. Every asset here already lives in /public.
 * Video tiles show `src` as their poster and play `video` in the lightbox.
 */

export type GalleryItem = {
  title: string;
  src: string;
  video?: string;
};

/** Bento pattern for the first items of a section (desktop, 12-col grid). */
export type GalleryLayout = "corporate" | "mountains" | "apartments" | "villas" | "rakaposhi" | "wedding";

export type GallerySection = {
  id: string;
  title: string;
  description: string;
  layout: GalleryLayout;
  tone: "stone" | "ivory" | "forest";
  items: GalleryItem[];
};

const G = "/images/gallery";
const V = "/images/villas";
const ST = "/school-trips/images";

/** Same photo as 9f34…ac.png, AI-upscaled 4x (Real-ESRGAN x4plus) to 3840×2560. */
export const GALLERY_HERO = `${G}/gallery-hero-4k.jpg`;
export const GALLERY_CTA_BG = `${ST}/hv-school-trips-01-hero-mountain-view-bhurban-1600.jpg`;

export const GALLERY_SECTIONS: GallerySection[] = [
  {
    id: "corporate-retreat-camp",
    title: "Corporate Retreat Camp",
    description:
      "Executive strategy sessions, outdoor team-building lawns, camp arrangements and evening bonfires beneath the Bhurban pines.",
    layout: "corporate",
    tone: "stone",
    items: [
      { title: "Morning Strategy in the Garden Pavilion", src: "/assets/gallery-garden.jpg", video: "/videos/landing-page-6.mp4" },
      { title: "Twilight Bonfire & Fireside Dialogue", src: "/assets/journal-bonfire.jpg" },
      { title: "Private Retreat Camp & Lawn Setup", src: `${ST}/hv-school-trips-03-lawn-group-space-hills-1200.jpg` },
      { title: "Activity Lawns & Team Games", src: `${ST}/hv-school-trips-04-activity-area-lawns-climbing-wall-1200.jpg`, video: "/videos/homepage-video.mp4" },
      { title: "Executive Boardroom Session", src: `${ST}/hv-school-trips-07-conference-hall-1200.jpg` },
      { title: "Team Dining Terrace", src: `${ST}/hv-school-trips-05-dining-terrace-1200.jpg` },
      { title: "Valley-View Breakout Lounge", src: "/assets/retreat.jpg" },
      { title: "Estate Lawns for Group Offsites", src: `${ST}/hv-school-trips-02-estate-overview-villas-lawns-1200.jpg` },
    ],
  },
  {
    id: "escape-to-the-mountains",
    title: "Escape to the Mountains",
    description:
      "Misty Himalayan ridges, cloud-filled valley views, pine forest walks and tranquil outdoor moments in mountain stillness.",
    layout: "mountains",
    tone: "ivory",
    items: [
      { title: "Green Ridges of the Murree Hills", src: `${G}/f2f0dea879808eea66e4045331eb8fc090cd419b.png`, video: "/videos/homepage-video2.mp4" },
      { title: "Clouds Rolling Over the Valley", src: `${ST}/hv-school-trips-12-clouds-over-the-valley-1200.jpg` },
      { title: "Pine Forest Walking Trail", src: "/assets/murree-forest-pines.jpg" },
      { title: "Aerial Film Over the Pines", src: `${ST}/hv-school-trips-11-estate-aerial-pines-1200.jpg`, video: "/assets/hero-video.mp4" },
      { title: "Mountain View from the Estate", src: `${ST}/hv-school-trips-01-hero-mountain-view-bhurban-1200.jpg` },
      { title: "Winter Light Over the Lodge", src: "/images/winter-villas/winter-lodge-view.jpeg" },
      { title: "First Snow on the Pines", src: "/images/winter-villas/snowy-lodge-branches.jpeg" },
      { title: "Snow-Covered Terraces", src: "/images/winter-villas/lodge-terraces-snow.jpeg" },
      { title: "Evening Over the Estate", src: `${ST}/hv-school-trips-08-evening-estate-view-1200.jpg` },
    ],
  },
  {
    id: "himalaya-apartments",
    title: "Himalaya Apartments",
    description:
      "Contemporary mountain apartments featuring warm interiors, sunlit bedrooms, dining spaces and private valley-facing balconies.",
    layout: "apartments",
    tone: "stone",
    items: [
      { title: "Balcony Door to the Valley", src: `${G}/fa20a33639ef1c443ed04ee5c65297526e8629a3.png` },
      { title: "Panoramic Living Salon", src: `${V}/complete-apt2.jpeg` },
      { title: "Private Dining & Valley Balcony Walkthrough", src: `${V}/complete-apt4.jpg`, video: "/videos/landing-page-3.mp4" },
      { title: "Master Bedroom Morning Light", src: `${G}/0f9342fba1c8d0b0d800956e6dc3837d6617a7bd.png` },
      { title: "Velvet Lounge & Window Seat", src: `${V}/complete-apt3.jpeg` },
      { title: "Family Living Room", src: `${V}/complete-apt5.jpg` },
      { title: "Apartment Bedroom Suite", src: `${V}/single-apt1.jpg` },
      { title: "Timber-Ceiling Bedroom", src: `${V}/single-apt3.jpg` },
      { title: "Formal Dining Corner", src: `${V}/complete-apt.jpeg` },
    ],
  },
  {
    id: "himalaya-luxury-villas",
    title: "Himalaya Luxury Villas",
    description:
      "Multi-level architectural residences with stone accents, bespoke bedrooms, timber lounges and private mountain-facing terraces.",
    layout: "villas",
    tone: "ivory",
    items: [
      { title: "Villa Architecture & Terraces", src: `${G}/9f34f075364cc3ddf4e34747a93f30cfddbdc9ac.png`, video: "/videos/landing-page-5.mp4" },
      { title: "Timber-Beam Hearth Lounge", src: `${G}/de283884d36139bafd08ffc3286b8d2a49bc813b.jpg` },
      { title: "Stone & Glass Balconies", src: `${V}/lux-complete3.jpg` },
      { title: "Bedroom with Valley View", src: `${V}/lux-single3.jpg`, video: "/videos/landing-page-1.mp4" },
      { title: "Carved Headboard Suite", src: `${V}/lux-suite1.jpg` },
      { title: "Attic Villa Bedroom", src: `${V}/lux-attic-villa.jpg` },
      { title: "Stone Stairwell & Greenery", src: `${V}/lux-complete.jpg` },
      { title: "Heritage Suite Bedroom", src: `${V}/lux-suite3.jpg` },
    ],
  },
  {
    id: "rakaposhi-villa",
    title: "Rakaposhi Villa",
    description:
      "Our signature private retreat — curated interiors, statement lounges, a fitted kitchen and an expansive terrace looking over the valley.",
    layout: "rakaposhi",
    tone: "forest",
    items: [
      { title: "Rakaposhi Villa — Guest Reel", src: `${V}/rak-complete-villa.jpg`, video: "/videos/landing-page-4.mp4" },
      { title: "The Master Suite & Walnut Joinery", src: `${V}/rak-complete.jpg` },
      { title: "Wraparound Valley Terrace", src: `${V}/rak-complete2.jpg` },
      { title: "Lounge & Statement Ceiling", src: `${V}/rak-complete1.jpg` },
      { title: "Evening Salon in Violet Light", src: `${V}/rak-complete9.jpg` },
      { title: "Garden-Inlay Family Lounge", src: `${V}/rak-complete8.jpg` },
      { title: "Guest Bedroom with Balcony", src: `${V}/rak-complete10.jpg` },
      { title: "Fitted Villa Kitchen", src: `${V}/rak-complete5.jpg` },
      { title: "Second Bedroom Suite", src: `${V}/rak-complete6.jpg` },
    ],
  },
  {
    id: "wedding-destination",
    title: "Wedding Destination",
    description:
      "Romantic outdoor mountain ceremonies, floral arches, candlelit reception tables and twilight celebrations under the stars.",
    layout: "wedding",
    tone: "stone",
    items: [
      { title: "Candlelit Floral Reception Dining", src: "/assets/wedding2.jpg" },
      { title: "Floral Arch Ceremony at Dusk", src: "/assets/nikah-hero.png", video: "/videos/landing-page-2.mp4" },
      { title: "Mehndi Night Under the Lights", src: "/assets/wedding5.jpg", video: "/assets/moments-video.mp4" },
      { title: "Sunset Canopy on the Mountain Lawn", src: "/assets/wedding4.jpg" },
      { title: "Nikah Ceremony Setup", src: "/assets/nikah-ceremony-setup.png" },
      { title: "Aerial View of the Wedding Lawn", src: "/assets/nikah-aerial-lawn.png" },
      { title: "Wedding Buffet Spread", src: "/assets/nikah-buffet.png" },
      { title: "Floral Stage Detail", src: "/assets/nikah-stage-close.png" },
      { title: "Table Florals & Candlelight", src: "/assets/wedding6.jpg" },
    ],
  },
];
