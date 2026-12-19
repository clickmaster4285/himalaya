"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, Play, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import {
  GALLERY_CTA_BG,
  GALLERY_HERO,
  GALLERY_SECTIONS,
  type GalleryItem,
  type GalleryLayout,
  type GallerySection,
} from "./gallery-data";

const GOLD = "#C9A46A";
const LOAD_STEP = 6;

type Filter = "all" | "photos" | "videos";

/**
 * Desktop bento spans for the first tiles of each section (12-col grid, row unit set on the grid).
 * Literal class strings so Tailwind picks them up.
 */
const LAYOUTS: Record<GalleryLayout, string[]> = {
  corporate: ["md:col-span-6 md:row-span-2", "md:col-span-3", "md:col-span-3", "md:col-span-3", "md:col-span-3"],
  mountains: ["md:col-span-12 md:row-span-2", "md:col-span-4", "md:col-span-4", "md:col-span-4"],
  apartments: ["md:col-span-5", "md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-6", "md:col-span-6"],
  villas: ["md:col-span-6 md:row-span-2", "md:col-span-3 md:row-span-2", "md:col-span-3", "md:col-span-3"],
  rakaposhi: ["md:col-span-8 md:row-span-2", "md:col-span-4", "md:col-span-4", "md:col-span-5", "md:col-span-7"],
  wedding: ["md:col-span-4", "md:col-span-8 md:row-span-2", "md:col-span-4", "md:col-span-12 md:row-span-2"],
};
const EXTRA_SPAN = "md:col-span-4";

const TONES: Record<GallerySection["tone"], { bg: string; dark: boolean }> = {
  stone: { bg: "bg-[#ECE8E1]", dark: false },
  ivory: { bg: "bg-[#F7F5F1]", dark: false },
  forest: { bg: "bg-[#1F2A26]", dark: true },
};

function formatDuration(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/** Reads a video's real length from its metadata once the tile scrolls into view. */
function useVideoDuration(src: string | undefined, ref: React.RefObject<HTMLElement | null>) {
  const [duration, setDuration] = useState<string | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!src || !el) return;
    let probe: HTMLVideoElement | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        probe = document.createElement("video");
        probe.preload = "metadata";
        probe.muted = true;
        probe.onloadedmetadata = () => {
          if (probe && Number.isFinite(probe.duration)) setDuration(formatDuration(probe.duration));
          probe?.removeAttribute("src");
          probe?.load();
        };
        probe.src = src;
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (probe) {
        probe.onloadedmetadata = null;
        probe.removeAttribute("src");
      }
    };
  }, [src, ref]);
  return duration;
}

function GalleryTile({
  item,
  className,
  priority,
  onOpen,
}: {
  item: GalleryItem;
  className: string;
  priority?: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const duration = useVideoDuration(item.video, ref);

  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      onClick={onOpen}
      aria-label={`${item.video ? "Play video" : "View photo"}: ${item.title}`}
      className={cn(
        "group relative overflow-hidden rounded-xs bg-[#141A18] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46A]",
        className,
      )}
    >
      <Image
        src={item.src}
        alt={item.title}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, (min-width: 768px) 60vw, 100vw"
        className="object-cover transition-transform duration-1200 ease-out group-hover:scale-[1.04]"
      />
      <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />

      {item.video && (
        <>
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <Play className="h-2.5 w-2.5 fill-current" />
            Video{duration ? ` ${duration}` : ""}
          </span>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/30 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-12 md:w-12">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </>
      )}

      <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <span className="block max-w-[90%] font-display text-base leading-tight text-white sm:text-lg md:text-xl">
          {item.title}
        </span>
      </span>
    </motion.button>
  );
}

function GallerySectionBlock({
  section,
  index,
  onOpen,
}: {
  section: GallerySection;
  index: number;
  onOpen: (items: GalleryItem[], at: number) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const pattern = LAYOUTS[section.layout];
  const [visible, setVisible] = useState(pattern.length);
  const tone = TONES[section.tone];

  const photos = section.items.filter((i) => !i.video).length;
  const videos = section.items.length - photos;

  const filtered = useMemo(
    () =>
      section.items.filter((i) => (filter === "all" ? true : filter === "videos" ? !!i.video : !i.video)),
    [section.items, filter],
  );
  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: section.items.length },
    { key: "photos", label: "Photos", count: photos },
    { key: "videos", label: "Videos", count: videos },
  ];

  return (
    <section id={section.id} className={cn(tone.bg, "scroll-mt-20 py-16 md:py-24")}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div
              className={cn(
                "flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em]",
                tone.dark ? "text-white/60" : "text-[#6F6A60]",
              )}
            >
              <span style={{ color: GOLD }}>{String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-10" style={{ background: GOLD }} />
              <span>
                {section.items.length} Media Items · {photos} {photos === 1 ? "Photo" : "Photos"} · {videos}{" "}
                {videos === 1 ? "Video" : "Videos"}
              </span>
            </div>
            <h2
              className={cn(
                "mt-3 font-display text-3xl font-normal leading-tight md:text-4xl",
                tone.dark ? "text-white" : "text-[#1C1C1A]",
              )}
            >
              {section.title}
            </h2>
          </div>
          <p
            className={cn(
              "max-w-sm text-sm leading-relaxed md:text-right",
              tone.dark ? "text-white/65" : "text-[#6F6A60]",
            )}
          >
            {section.description}
          </p>
        </div>

        {/* Tabs */}
        <div
          className={cn(
            "mt-6 flex gap-6 border-b md:mt-8",
            tone.dark ? "border-white/15" : "border-[#1C1C1A]/10",
          )}
          role="tablist"
          aria-label={`${section.title} media filter`}
        >
          {tabs.map((t) => {
            const active = filter === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(t.key);
                  setVisible(pattern.length);
                }}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors",
                  active
                    ? tone.dark
                      ? "border-[#C9A46A] text-white"
                      : "border-[#1C1C1A] text-[#1C1C1A]"
                    : tone.dark
                      ? "border-transparent text-white/45 hover:text-white/80"
                      : "border-transparent text-[#1C1C1A]/45 hover:text-[#1C1C1A]/80",
                )}
              >
                {t.label} ({t.count})
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-flow-dense grid-cols-2 auto-rows-[170px] gap-3 sm:auto-rows-[210px] md:mt-10 md:grid-cols-12 md:auto-rows-[200px] md:gap-4 lg:auto-rows-[230px]"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((item, i) => (
              <GalleryTile
                key={`${filter}-${item.src}-${item.title}`}
                item={item}
                priority={index === 0 && i === 0}
                onOpen={() => onOpen(filtered, i)}
                className={cn(
                  // Phones: every third tile is full width; a lone last half-tile goes full width too.
                  i % 3 === 0 || (i === shown.length - 1 && i % 3 === 1) ? "col-span-2" : "col-span-1",
                  i < pattern.length ? pattern[i] : EXTRA_SPAN,
                )}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {shown.length === 0 && (
          <p className={cn("mt-10 text-center text-sm", tone.dark ? "text-white/60" : "text-[#6F6A60]")}>
            Nothing here yet.
          </p>
        )}

        {/* Load more */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + LOAD_STEP)}
              className={cn(
                "inline-flex items-center gap-2 border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors",
                tone.dark
                  ? "border-white/40 text-white hover:bg-white hover:text-[#1F2A26]"
                  : "border-[#1C1C1A]/40 text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white",
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const item = items[index];
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, prev, next]);

  return (
    <motion.div
      className="fixed inset-0 z-100 flex flex-col bg-black/95"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-white md:px-8" onClick={(e) => e.stopPropagation()}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.src + item.title}
            className="absolute inset-0 flex items-center justify-center px-4 md:px-20"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {item.video ? (
              <video
                key={item.video}
                src={item.video}
                poster={item.src}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full"
              />
            ) : (
              <div className="relative h-full w-full">
                <Image src={item.src} alt={item.title} fill sizes="100vw" className="object-contain" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition-colors hover:bg-white/10 md:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition-colors hover:bg-white/10 md:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <p className="px-5 py-5 text-center font-display text-xl text-white md:text-2xl" onClick={(e) => e.stopPropagation()}>
        {item.title}
      </p>
    </motion.div>
  );
}

export default function GalleryClient() {
  const [lightbox, setLightbox] = useState<{ items: GalleryItem[]; index: number } | null>(null);
  const close = useCallback(() => setLightbox(null), []);
  const setIndex = useCallback((i: number) => setLightbox((lb) => (lb ? { ...lb, index: i } : lb)), []);

  return (
    <main className="bg-[#F7F5F1]">
      <Navbar />

      {/* Hero */}
      <section className="relative flex h-[70vh] min-h-115 items-center justify-center overflow-hidden md:h-[85vh]">
        <Image
          src={GALLERY_HERO}
          alt="Himalaya Villas and Resort exterior in Bhurban, Murree"
          fill
          priority
          // Served as the 3840px file: the optimizer caps at 2048px (next.config deviceSizes).
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          className="relative z-10 px-6 text-center text-white"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/80 md:text-xs">
            Explore Our World
          </p>
          <h1 className="mt-4 font-display text-5xl font-normal md:text-7xl">Our Gallery</h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/80 md:text-base">
            Explore the beauty, luxury and unforgettable moments at Himalaya Villas.
          </p>
        </motion.div>
        <a
          href={`#${GALLERY_SECTIONS[0].id}`}
          aria-label="Scroll to gallery"
          className="absolute bottom-8 left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white/10"
        >
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {GALLERY_SECTIONS.map((section, i) => (
        <GallerySectionBlock
          key={section.id}
          section={section}
          index={i}
          onOpen={(items, at) => setLightbox({ items, index: at })}
        />
      ))}

      {/* CTA */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <Image src={GALLERY_CTA_BG} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#121A17]/70" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: GOLD }}>
            [ Plan Your Stay ]
          </p>
          <h2 className="mt-4 font-display text-4xl font-normal leading-tight md:text-5xl">
            Your Next Beautiful Memory Begins Here.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/80 md:text-base">
            Discover the beauty of Himalaya Villas &amp; Resorts and create moments worth remembering.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/book-your-stay"
              className="inline-flex w-full items-center justify-center px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C1C1A] transition-opacity hover:opacity-90 sm:w-auto"
              style={{ background: GOLD }}
            >
              Book Your Stay
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center border border-white/60 px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {lightbox && (
          <Lightbox items={lightbox.items} index={lightbox.index} onClose={close} onIndex={setIndex} />
        )}
      </AnimatePresence>
    </main>
  );
}
