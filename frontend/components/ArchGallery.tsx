"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Play, Snowflake, X } from "lucide-react";

type Photo = {
  src: string;
  alt: string;
  label: string;
  subtitle: string;
  /** Grid placement on md+ screens (4 columns x 3 rows). */
  area: string;
  sizes: string;
};

type Clip = { src: string; title: string; caption: string };

const photos: Photo[] = [
  {
    src: "/images/winter-villas/winter-lodge-view.jpeg",
    alt: "Snow-covered lodge and mountain view",
    label: "The Ridge",
    subtitle: "Snow-covered lodge and mountain view",
    area: "col-span-2 row-span-2 md:col-span-2 md:row-span-2",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    src: "/images/winter-villas/winter-img2.jpeg",
    alt: "Fresh snowfall on the lane beside the lodge",
    label: "First Footsteps",
    subtitle: "Fresh snow on the lane beside the lodge",
    area: "row-span-2 md:col-span-1 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/winter-villas/lodge-terraces-snow.jpeg",
    alt: "Lodge terraces after snowfall",
    label: "Terraces",
    subtitle: "Lodge terraces after snowfall",
    area: "md:col-span-1 md:row-span-1",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/winter-villas/snowy-lodge-branches.jpeg",
    alt: "Snow-laden branches beside the lodge",
    label: "Branches",
    subtitle: "Snow-laden branches beside the lodge",
    area: "md:col-span-1 md:row-span-1",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/winter-villas/winter-img.jpeg",
    alt: "Snow-dusted garden courtyard with fountain on a misty morning",
    label: "The Garden",
    subtitle: "Mist and snow over the fountain courtyard",
    area: "col-span-2 md:col-span-2 md:row-span-1",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    src: "/images/winter-villas/winter-lodge-courtyard.jpeg",
    alt: "Snow-covered lodge courtyard",
    label: "Courtyard",
    subtitle: "Snow-covered lodge courtyard",
    area: "md:col-span-1 md:row-span-1",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/winter-villas/winter-lodge-path.jpeg",
    alt: "Snowy pathway through the lodge grounds",
    label: "The Path",
    subtitle: "A quiet walk through the grounds",
    area: "md:col-span-1 md:row-span-1",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
];

const clips: Clip[] = [
  { src: "/videos/winters_video.mp4", title: "First Flakes", caption: "The season's first snowfall" },
  { src: "/videos/winters_video2.mp4", title: "White Grounds", caption: "The lodge under fresh snow" },
  { src: "/videos/winters_video3.mp4", title: "Pine & Powder", caption: "Snow drifting through the pines" },
  { src: "/videos/winters_video4.mp4", title: "Quiet Hours", caption: "A still winter afternoon" },
  { src: "/videos/winters_video5.mp4", title: "Snow Walk", caption: "A stroll around the resort" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: i * 0.08 },
  }),
};

type LightboxState = { kind: "photo" | "clip"; index: number } | null;

/** Plays a muted preview only while the card is on screen. */
function ClipCard({ clip, index, onOpen }: { clip: Clip; index: number; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      aria-label={`Play video: ${clip.title}`}
      className="group relative aspect-[9/16] w-[70vw] max-w-[280px] shrink-0 snap-center overflow-hidden rounded-2xl bg-[color:var(--navy-deep)] text-left shadow-[0_24px_60px_-30px_rgba(15,27,61,0.55)] ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[0_30px_70px_-25px_rgba(15,27,61,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)] sm:w-[42vw] lg:w-auto lg:max-w-none"
    >
      <video
        ref={videoRef}
        src={clip.src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy-deep)]/90 via-[color:var(--navy-deep)]/10 to-[color:var(--navy-deep)]/20" />

      <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
        0{index + 1}
      </span>

      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
        <Play className="ml-0.5 h-5 w-5 fill-current" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="mb-3 h-px w-8 bg-[color:var(--gold)] transition-all duration-500 group-hover:w-14" />
        <h4 className="font-serif text-xl text-white">{clip.title}</h4>
        <p className="mt-1 text-sm text-white/75">{clip.caption}</p>
      </div>
    </motion.button>
  );
}

export default function ArchGallery() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const reelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = current.kind === "photo" ? photos.length : clips.length;
      return { ...current, index: (current.index + dir + total) % total };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  const scrollReel = (dir: 1 | -1) => {
    const reel = reelRef.current;
    if (!reel) return;
    reel.scrollBy({ left: dir * reel.clientWidth * 0.8, behavior: "smooth" });
  };

  const activePhoto = lightbox?.kind === "photo" ? photos[lightbox.index] : null;
  const activeClip = lightbox?.kind === "clip" ? clips[lightbox.index] : null;
  const total = lightbox ? (lightbox.kind === "photo" ? photos.length : clips.length) : 0;

  return (
    <section id="gallery" className="relative overflow-hidden bg-[color:var(--frost)] py-24 md:py-28">
      {/* Soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-white/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">
            <Snowflake className="h-3.5 w-3.5" />
            A Winter Journal
            <Snowflake className="h-3.5 w-3.5" />
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[color:var(--navy-deep)] md:text-5xl">
            Winter at the Lodge
          </h2>
          <p className="mt-4 text-[color:var(--navy)]/70">
            When snow settles over Bhurban, the lodge turns quiet and white. Here are a few of
            those days, in stills and in motion.
          </p>
        </motion.div>

        {/* Photo mosaic */}
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:h-[760px] md:auto-rows-auto md:grid-cols-4 md:grid-rows-3 md:gap-4">
          {photos.map((photo, index) => (
            <motion.button
              type="button"
              key={photo.src}
              onClick={() => setLightbox({ kind: "photo", index })}
              variants={fadeUp}
              custom={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              aria-label={`View photo: ${photo.label}`}
              className={`group relative overflow-hidden rounded-2xl text-left shadow-[0_20px_60px_-30px_rgba(15,27,61,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)] ${photo.area}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={photo.sizes}
                quality={90}
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy-deep)]/85 via-[color:var(--navy-deep)]/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className={`font-serif text-white ${index === 0 ? "text-2xl md:text-3xl" : "text-lg"}`}>
                  {photo.label}
                </h3>
                <p className="mt-1 line-clamp-2 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">
                  {photo.subtitle}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Video reel */}
        <div className="mt-24">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">
                Snowfall in Motion
              </p>
              <h3 className="mt-3 font-serif text-3xl text-[color:var(--navy-deep)] md:text-4xl">
                Watch the Season Unfold
              </h3>
              <p className="mt-3 text-[color:var(--navy)]/70">
                Short clips filmed at the lodge. Tap any one to watch it full screen with sound.
              </p>
            </div>

            <div className="flex gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => scrollReel(-1)}
                aria-label="Previous videos"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--navy-deep)]/15 bg-white text-[color:var(--navy-deep)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollReel(1)}
                aria-label="Next videos"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--navy-deep)]/15 bg-white text-[color:var(--navy-deep)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          <div
            ref={reelRef}
            className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {clips.map((clip, index) => (
              <ClipCard
                key={clip.src}
                clip={clip}
                index={index}
                onOpen={() => setLightbox({ kind: "clip", index })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="winter-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto?.label ?? activeClip?.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[color:var(--navy-deep)]/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous"
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next"
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={`${lightbox.kind}-${lightbox.index}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
                className="flex max-h-full flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                {activePhoto && (
                  <div className="relative h-[75vh] w-[88vw] max-w-6xl">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="90vw"
                      quality={90}
                      className="object-contain"
                    />
                  </div>
                )}
                {activeClip && (
                  <video
                    key={activeClip.src}
                    src={activeClip.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[78vh] w-auto max-w-[88vw] rounded-xl bg-black shadow-2xl"
                  />
                )}
                <figcaption className="mt-5 text-center">
                  <p className="font-serif text-xl text-white">
                    {activePhoto?.label ?? activeClip?.title}
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    {activePhoto?.subtitle ?? activeClip?.caption}
                    <span className="mx-2 text-white/30">·</span>
                    {lightbox.index + 1} / {total}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
