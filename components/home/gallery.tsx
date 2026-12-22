import Image from "next/image";
import { SectionCta } from "@/components/section-cta";

const photos = [
  { src: "/images/room-1.jpg", alt: "Villa rooms and accommodation", position: "object-[20%_30%]", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/hero-img-1.jpg", alt: "Property grounds and river setting", position: "object-[60%_40%]", span: "" },
  { src: "/images/hero-image-2.jpg", alt: "Dining at Araliya Villa", position: "object-[40%_70%]", span: "" },
  { src: "/images/wedding-img.jpg", alt: "Weddings and event spaces", position: "object-[80%_50%]", span: "md:col-span-2" },
  { src: "/images/hero-2.jpeg", alt: "Madu Ganga boat safari scenery", position: "object-[30%_60%]", span: "" },
  { src: "/images/hero-img-3.jpg", alt: "Guest experience at the villa", position: "object-[50%_20%]", span: "" },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#f3f5f4] text-[#0f1c1a]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/55">
              Visuals
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] font-semibold text-[clamp(2.75rem,6vw,4.25rem)] leading-[1.1]">
              Explore Our Gallery
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70 md:text-lg">
              A glimpse of rooms, property, dining, events, and the Madu Ganga
              safari—moments that capture the spirit of Araliya Villa.
            </p>
          </div>
          <SectionCta href="/gallery" className="mt-0 shrink-0">
            View Full Gallery
          </SectionCta>
        </div>

        <div className="mt-14 grid auto-rows-[12rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {photos.map((photo) => (
            <div
              key={photo.alt}
              className={`relative overflow-hidden ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className={`object-cover transition duration-700 hover:scale-105 ${photo.position}`}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
