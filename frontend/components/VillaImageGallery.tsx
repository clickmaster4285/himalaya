// components/VillaImageGallery.tsx
import Image from "next/image";
import { withErpImage, type ErpImageOverride } from "@/lib/erp-image-overrides";

interface VillaImageGalleryProps {
  images: string[];
  roomName: string;
  /** Images already shown elsewhere on the page (inline sections, hero, thumbnails). */
  exclude?: string[];
  /** Optional heading override. */
  heading?: string;
  /** ERP alt / file edits of the images, by position in the grid (lib/stay-page-erp-images.ts). */
  erpImages?: (ErpImageOverride | null)[];
}

export default function VillaImageGallery({
  images,
  roomName,
  exclude = [],
  heading = "Gallery",
  erpImages,
}: VillaImageGalleryProps) {
  const excludeSet = new Set(exclude);
  const remaining = images.filter((src) => !excludeSet.has(src));

  if (remaining.length === 0) return null;

  return (
    <section className="bg-[#e9e2d1] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl text-[#2b2b2b] leading-snug sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-3 h-px w-16 bg-[#c9a24a]" />

        {/* Markup mirrored by the selectors in lib/stay-page-erp-images.ts. */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {remaining.map((src, i) => {
            const image = withErpImage(erpImages?.[i], src, `${roomName} — view ${i + 1}`);
            return (
            <div
              key={src + i}
              className="relative aspect-square overflow-hidden rounded-lg border border-[#eee5d6] bg-white"
            >
              <Image
                src={image.src}
                alt={image.alt}
                unoptimized={image.unoptimized}
                fill
                className="object-cover transition duration-300 hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}