"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/wedding-1.jpg",
    alt: "Wedding celebration at Araliya Villa",
    name: "Priya & Amal",
    role: "Wedding guests",
    title: "Celebrated: Garden Reception",
    quote:
      "Araliya Villa made our celebration feel effortless. The halls, riverside setting, and warm team turned our day into something we will always remember.",
    rating: "4.9",
  },
  {
    src: "/images/wedding-2.jpg",
    alt: "Event gathering at Araliya Villa",
    name: "Nadeesha F.",
    role: "Corporate host",
    title: "Hosted: Company Function",
    quote:
      "Our corporate gathering ran smoothly from start to finish. The venue felt professional yet welcoming, with space that suited every part of the day.",
    rating: "4.9",
  },
  {
    src: "/images/wedding-3.jpg",
    alt: "Celebration setting at Araliya Villa",
    name: "James R.",
    role: "Family celebration",
    title: "Celebrated: Anniversary Lunch",
    quote:
      "A beautiful place for family milestones. Quiet grounds, thoughtful hospitality, and a setting that made everyone feel at ease.",
    rating: "5.0",
  },
] as const;

const SLIDE_INTERVAL_MS = 5000;

export function WeddingsSection() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const progress = ((active + 1) / slides.length) * 100;

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [active]);

  const goPrev = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () =>
    setActive((current) => (current + 1) % slides.length);

  return (
    <section
      id="weddings"
      className="relative overflow-hidden bg-[#f7f7f5] text-[#0f1c1a]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-16">
          <h2 className="max-w-xl font-[family-name:var(--font-script)] text-[clamp(2rem,4vw,2.85rem)] font-semibold leading-[1.15] tracking-tight text-[#0f1c1a]">
            Discover Celebrations,
            <br />
            Moments, And Inspiration.
          </h2>
          <p className="max-w-md font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/55 md:text-right md:text-lg">
            Explore our halls and riverside setting for weddings, gatherings,
            and corporate functions—crafted for occasions that matter.
          </p>
        </div>

        <div className="relative mt-12 md:mt-16">
          <div
            className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] md:aspect-[21/10] md:rounded-[2rem]"
            aria-roledescription="carousel"
            aria-label="Celebration photos"
          >
            {slides.map((item, index) => {
              const isActive = index === active;
              return (
                <div
                  key={item.src}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive
                      ? "z-[1] opacity-100"
                      : "z-0 pointer-events-none opacity-0"
                  }`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${slides.length}`}
                  aria-hidden={!isActive}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                    priority={index === 0}
                  />
                </div>
              );
            })}
            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/25 via-transparent to-black/10" />

            <div className="absolute bottom-5 left-5 z-[3] md:bottom-8 md:left-8">
              <p className="font-[family-name:var(--font-jost)] text-xs font-medium tracking-wide text-white md:text-sm">
                {active + 1}/{slides.length}
              </p>
              <div className="mt-2 h-[2px] w-24 overflow-hidden rounded-full bg-white/35 md:w-32">
                <div
                  className="h-full rounded-full bg-white transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Overlapping testimonial card */}
          <div className="relative z-20 mx-4 -mt-16 rounded-[1.35rem] bg-white p-5 shadow-[0_20px_60px_rgba(15,28,26,0.12)] md:absolute md:bottom-8 md:right-8 md:mx-0 md:mt-0 md:w-[min(100%,24rem)] md:rounded-[1.5rem] md:p-6 lg:w-[26rem]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[#0f1c1a]/10">
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="44px"
                    aria-hidden
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-jost)] text-sm font-semibold tracking-wide text-[#0f1c1a]">
                    {slide.name}
                  </p>
                  <p className="font-[family-name:var(--font-jost)] text-xs font-light tracking-wide text-[#0f1c1a]/45">
                    {slide.role}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <div className="relative h-5 w-5">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="20px"
                    aria-hidden
                  />
                </div>
                <span className="font-[family-name:var(--font-jost)] text-xs font-semibold tracking-wide text-[#0f1c1a]">
                  Araliya
                </span>
              </div>
            </div>

            <p className="mt-5 font-[family-name:var(--font-jost)] text-sm font-semibold tracking-wide text-[#0f1c1a]">
              {slide.title}
            </p>
            <p className="mt-2 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-lg">
              “{slide.quote}”
            </p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5" aria-label={`${slide.rating} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5 fill-[#c4a574]"
                      aria-hidden
                    >
                      <path d="M10 1.5l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L10 13.8 4.9 16.6l1.2-5.5L2 7.3l5.6-.6L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <span className="font-[family-name:var(--font-jost)] text-sm font-medium text-[#0f1c1a]">
                  {slide.rating}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous celebration story"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0f1c1a]/15 bg-white text-[#0f1c1a] transition hover:bg-[#0f1c1a]/5"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next celebration story"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f1c1a] text-white transition hover:bg-[#0f1c1a]/85"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
