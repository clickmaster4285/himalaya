"use client";

import { useState } from "react";
import Link from "next/link";
import { Volume2, VolumeX } from "lucide-react";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  src: string;
  poster?: string;
};

type VideoTestimonialsProps = {
  videos: Video[];
};

export default function VideoTestimonials({
  videos,
}: VideoTestimonialsProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-12">
      <div className="flex flex-row items-center justify-center gap-4 sm:gap-6">
        {videos.map((video) => (
          <TestimonialVideo key={video.id} src={video.src} />
        ))}
      </div>

      <div className="flex max-w-md flex-col items-center text-center lg:items-start lg:text-left">
        <p className="font-display text-xl italic leading-relaxed text-[#2b2b2b] sm:text-2xl md:text-3xl">
          &ldquo;The perfect escape from the city. The private villas offer unmatched tranquility.&rdquo;
        </p>
        <Link
          href="/book-your-stay"
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#c9a24a] bg-[#fdfaf3] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#2b2b2b] transition hover:bg-[#f5efdf]"
        >
          Book Now
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function TestimonialVideo({ src }: { src: string }) {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div
      className="relative flex-shrink-0 overflow-hidden rounded-2xl shadow-2xl"
      style={{
        aspectRatio: "9 / 16",
        width: "clamp(180px, 22vw, 280px)",
        border: "1px solid rgba(201, 162, 74, 0.35)",
      }}
    >
      <video
        src={src}
        muted={isMuted}
        autoPlay
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={() => setIsMuted((muted) => !muted)}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-2.5 py-1 sm:py-1.5 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.12em] backdrop-blur-sm transition hover:brightness-110"
        style={{
          background: "rgba(0, 0, 0, 0.5)",
          color: "#fdfaf3",
          border: "1px solid rgba(201, 162, 74, 0.55)",
        }}
      >
        {isMuted ? (
          <>
            <VolumeX className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            Sound
          </>
        ) : (
          <>
            <Volume2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            On
          </>
        )}
      </button>
    </div>
  );
}
