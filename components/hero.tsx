"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

const HERO_SLIDES = [
  {
    src: "/images/hero-image-2.jpg",
    alt: "Araliya Villa exterior and grounds",
    position: "object-center",
  },
  {
    src: "/images/hero-img-1.jpg",
    alt: "Araliya Villa poolside and tropical surrounds",
    position: "object-center",
  },
  {
    src: "/images/hero-img-3.jpg",
    alt: "Pool and tropical setting at Araliya Villa",
    position: "object-center",
  },
] as const;

const SLIDE_INTERVAL_MS = 6000;

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M6.5 17.5 4 20v-4.2A7.5 7.5 0 1 1 12 19.5H8.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const chatHref = whatsappUrl(
    "Hello Araliya Villa, I would like to chat about a stay.",
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [activeSlide]);

  return (
    <section className="hero relative h-[100svh] min-h-[640px] w-full overflow-hidden text-white">
      {/* Full-bleed carousel */}
      <div className="absolute inset-0" aria-roledescription="carousel" aria-label="Villa highlights">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={`${slide.src}-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
              aria-hidden={!isActive}
            >
              <Image
                key={isActive ? `zoom-${activeSlide}` : `idle-${index}`}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                className={`object-cover ${slide.position} ${
                  isActive ? "hero-image" : "scale-105"
                }`}
                sizes="100vw"
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />
      </div>

      {/* Subtle frame */}
      <div
        className="pointer-events-none absolute inset-3 z-20 border border-white/25 md:inset-4"
        aria-hidden
      />

      <SiteNav />

      {/* Center content */}
      <div className="relative z-30 flex h-[calc(100%-5.5rem)] flex-col items-center justify-center px-6 pb-24 text-center">
        <div className="hero-content flex flex-col items-center">
          <Image
            src="/images/araliya.ico"
            alt=""
            width={72}
            height={72}
            className="hero-birds mb-4 h-14 w-14 object-contain brightness-0 invert contrast-150 drop-shadow-[0_0_1px_rgba(255,255,255,1)] drop-shadow-[0_0_1.5px_rgba(255,255,255,0.95)] md:mb-5 md:h-16 md:w-16"
            unoptimized
            aria-hidden
          />
          <h1 className="max-w-4xl font-[family-name:var(--font-script)] font-semibold text-[clamp(2.5rem,7vw,5.25rem)] leading-[1.1] tracking-wide text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)]">
             Beautiful Stay by the Madu Ganga
          </h1>
          <p className="mt-3 max-w-md font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/85 md:text-lg">
          Discover exceptional hospitality, tranquil surroundings, and experiences worth remembering at Araliya Villa.
          </p>
        </div>

        <a
          href={chatHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-chat mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0] md:mt-12"
        >
          <ChatIcon />
          Chat with us
        </a>
      </div>

      {/* Carousel indicators */}
      <div
        className="hero-carousel-dots absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5"
        role="tablist"
        aria-label="Hero slides"
      >
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={index === activeSlide}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === activeSlide
                ? "w-8 bg-[#e5d3b3]"
                : "w-1.5 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* Discover scroll cue */}
      <a
        href="#rooms"
        className="hero-discover absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 font-[family-name:var(--font-jost)] text-[10px] uppercase tracking-[0.35em] text-white/85 transition hover:text-white"
      >
        Discover
        <span className="hero-discover-line block h-5 w-px bg-white/70" aria-hidden />
      </a>
    </section>
  );
}
