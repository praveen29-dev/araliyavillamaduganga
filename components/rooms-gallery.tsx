"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type GallerySlide = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

type RoomsGalleryProps = {
  slides: readonly GallerySlide[];
};

export function RoomsGallery({ slides }: RoomsGalleryProps) {
  const [active, setActive] = useState(0);
  const count = slides.length;
  const current = slides[active];

  const goPrev = useCallback(() => {
    setActive((i) => (i - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActive((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, 5500);

    return () => window.clearInterval(id);
  }, [active, count]);

  return (
    <div className="relative w-full">
      <div className="relative px-12 sm:px-14 md:px-16">
        <div
          className="relative mx-auto h-[320px] w-full max-w-5xl sm:h-[380px] md:h-[440px] lg:h-[480px]"
          aria-roledescription="carousel"
          aria-label="Room photo gallery"
        >
          {slides.map((slide, index) => {
            const offset = getCircularOffset(index, active, count);
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const visible = abs <= 2;
            const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

            // Flat coverflow — stage % placement + scale only.
            const left = 50 + sign * (abs === 1 ? 26 : abs === 2 ? 44 : 0);
            const scale = abs === 0 ? 1 : abs === 1 ? 0.88 : 0.74;
            const zIndex = 30 - abs * 2;
            const opacity = !visible ? 0 : isActive ? 1 : abs === 1 ? 1 : 0.9;

            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => {
                  if (!isActive) setActive(index);
                }}
                className={`absolute top-1/2 h-[90%] max-h-full w-auto max-w-[min(280px,68%)] aspect-[3/4] overflow-hidden rounded-[1.5rem] border-0 bg-transparent p-0 shadow-[0_16px_40px_rgba(15,28,26,0.18)] transition-[left,transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4a574] sm:max-w-[min(300px,52%)] sm:rounded-[1.65rem] md:max-w-[320px] md:rounded-[1.85rem] ${
                  visible ? "pointer-events-auto" : "pointer-events-none"
                } ${abs === 2 ? "max-sm:invisible max-sm:pointer-events-none" : ""} ${
                  isActive
                    ? "cursor-default shadow-[0_24px_56px_rgba(15,28,26,0.28)]"
                    : "cursor-pointer"
                }`}
                style={{
                  left: `${left}%`,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  zIndex,
                  opacity,
                }}
                aria-label={
                  isActive
                    ? `${slide.title}, current slide`
                    : `Show ${slide.title}`
                }
                aria-current={isActive ? "true" : undefined}
                tabIndex={isActive ? 0 : -1}
              >
                <span className="absolute inset-0 block">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 55vw, 320px"
                    priority={index === 0}
                  />
                </span>
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-left sm:p-5">
                  <span className="block font-[family-name:var(--font-jost)] text-[15px] font-semibold tracking-wide text-white sm:text-lg">
                    {slide.title}
                  </span>
                  <span className="mt-1 block font-[family-name:var(--font-jost)] text-[11px] font-light tracking-wide text-white/80 sm:text-xs">
                    {isActive ? "Stay with us" : "Click to view"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goPrev}
          className="absolute left-0 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#0f1c1a]/08 text-[#0f1c1a] backdrop-blur-sm transition hover:bg-[#0f1c1a]/14 md:h-14 md:w-14"
          aria-label="Previous photo"
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-0 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#0f1c1a]/08 text-[#0f1c1a] backdrop-blur-sm transition hover:bg-[#0f1c1a]/14 md:h-14 md:w-14"
          aria-label="Next photo"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-xl px-4 text-center md:mt-10">
        <p className="font-[family-name:var(--font-jost)] text-sm font-medium tracking-wide text-[#0f1c1a] md:text-base">
          {current.title}
        </p>
        <p className="mt-2 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/55 md:text-[15px]">
          {current.caption}
        </p>
      </div>

      <div
        className="mt-6 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Gallery slides"
      >
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to ${slide.title}`}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? "w-7 bg-[#c4a574]"
                  : "w-2 bg-[#0f1c1a]/20 hover:bg-[#0f1c1a]/35"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function getCircularOffset(index: number, active: number, count: number) {
  let offset = index - active;
  const half = Math.floor(count / 2);
  if (offset > half) offset -= count;
  if (offset < -half) offset += count;
  return offset;
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 md:h-6 md:w-6" fill="none" aria-hidden>
      <path
        d={
          direction === "left"
            ? "M14.5 6.5 9 12l5.5 5.5"
            : "M9.5 6.5 15 12l-5.5 5.5"
        }
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
