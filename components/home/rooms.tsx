"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const ROOM_SLIDES = [
  {
    src: "/images/room-1.jpg",
    alt: "Featured guest room at Araliya Villa",
  },
  {
    src: "/images/room-2.jpg",
    alt: "Air-conditioned room interior at Araliya Villa",
  },
  {
    src: "/images/room-3.jpg",
    alt: "Villa accommodation overlooking the water",
  },
] as const;

const SLIDE_INTERVAL_MS = 4500;

const features = [
  {
    title: "Thoughtful Comfort",
    text: "Air-conditioned rooms with calm interiors, designed for restful nights after a day by the river.",
  },
  {
    title: "Flexible Stays",
    text: "From couples to small families, our rooms offer space and ease for every kind of guest.",
  },
];

const favorites = [
  { label: "Madu Ganga", icon: "river" },
  { label: "Boat Safari", icon: "boat" },
  { label: "Quiet Stay", icon: "stay" },
] as const;

export function RoomsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % ROOM_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [activeSlide]);

  return (
    <section
      id="rooms"
      className="relative overflow-hidden bg-[#f7f7f5] text-[#0f1c1a]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <h2 className="mx-auto max-w-3xl text-center font-[family-name:var(--font-script)] text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.15] tracking-tight text-[#0f1c1a]">
          Experience Excellence in Every Stay
        </h2>

        <div className="mt-14 grid items-center gap-12 md:mt-16 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left */}
          <div className="order-2 md:order-1 md:col-span-3">
            <h3 className="font-[family-name:var(--font-jost)] text-lg font-semibold leading-snug tracking-wide text-[#0f1c1a] md:text-xl">
              Your calm retreat by the Madu Ganga
            </h3>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-lg">
              At Araliya Villa, we believe every stay should feel warm, unhurried,
              and genuinely welcoming—from the first greeting to a quiet evening
              in your room.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex rounded-full bg-[#0f1c1a] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[12px] font-medium tracking-wide text-white transition hover:bg-[#0f1c1a]/85"
            >
              About Us
            </Link>

            <div className="mt-10">
              <p className="font-[family-name:var(--font-jost)] text-xs font-medium tracking-wide text-[#0f1c1a]/45">
                Guest favorites:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                {favorites.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 font-[family-name:var(--font-jost)] text-xs font-medium tracking-wide text-[#0f1c1a]/70"
                  >
                    <FavoriteIcon type={item.icon} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center image slider */}
          <div className="order-1 md:order-2 md:col-span-6">
            <div
              className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] md:max-w-lg md:rounded-[2rem]"
              aria-roledescription="carousel"
              aria-label="Room photos"
            >
              {ROOM_SLIDES.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${ROOM_SLIDES.length}`}
                    aria-hidden={!isActive}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 45vw"
                      priority={index === 0}
                    />
                  </div>
                );
              })}

              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                {ROOM_SLIDES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Show room photo ${index + 1}`}
                    aria-pressed={index === activeSlide}
                    onClick={() => setActiveSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeSlide
                        ? "w-6 bg-white"
                        : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="order-3 md:col-span-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={index > 0 ? "mt-6 border-t border-[#0f1c1a]/10 pt-6" : ""}
              >
                <h3 className="font-[family-name:var(--font-jost)] text-base font-semibold tracking-wide text-[#0f1c1a]">
                  {feature.title}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/55 md:text-lg">
                  {feature.text}
                </p>
              </div>
            ))}

            <div className="mt-8 border-t border-[#0f1c1a]/10 pt-6">
              <p className="font-[family-name:var(--font-jost)] text-xs font-medium tracking-wide text-[#0f1c1a]/45">
                Reviews:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center">
                  {ROOM_SLIDES.map((slide, index) => (
                    <div
                      key={slide.src}
                      className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-[#f7f7f5]"
                      style={{ marginLeft: index === 0 ? 0 : -10 }}
                    >
                      <Image
                        src={slide.src}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="36px"
                        aria-hidden
                      />
                    </div>
                  ))}
                  <div
                    className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f7f7f5] bg-[#0f1c1a] font-[family-name:var(--font-jost)] text-[10px] font-medium text-white"
                    style={{ marginLeft: -10 }}
                  >
                    120+
                  </div>
                </div>
                <p className="font-[family-name:var(--font-jost)] text-sm font-medium tracking-wide text-[#0f1c1a]">
                  4.9 Guest Ratings
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FavoriteIcon({ type }: { type: "river" | "boat" | "stay" }) {
  if (type === "river") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#0f1c1a]/70" fill="none" aria-hidden>
        <path
          d="M3 12c2-2 4-2 6 0s4 2 6 0M3 8c2-2 4-2 6 0s4 2 6 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "boat") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#0f1c1a]/70" fill="none" aria-hidden>
        <path
          d="M4 13l6-8 6 8H4zM3 15h14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#0f1c1a]/70" fill="none" aria-hidden>
      <path
        d="M4 9.5L10 4l6 5.5V16a1 1 0 01-1 1h-3.5v-4h-3v4H5a1 1 0 01-1-1V9.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
