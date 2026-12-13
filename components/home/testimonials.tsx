"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** 5-star guest reviews from Google and Tripadvisor. */
const reviews = [
  {
    quote:
      "Araliya Villa: Absolute 5-Star Gem! A stunning blend of luxury and tranquility. Spacious, modern design with a pristine pool, lush gardens, and top-tier amenities.",
    name: "Gimantha Jayampath",
    detail: "Google · Family holiday",
    rating: 5,
  },
  {
    quote:
      "Great stay! The lake view was absolutely beautiful, especially from the balcony. Very relaxing atmosphere and a perfect place to unwind. Highly recommended!",
    name: "Manoj Chandrasiri",
    detail: "Google",
    rating: 5,
  },
  {
    quote:
      "Boat ride and guide is top tier! Amazing views with peaceful and beautiful scenery. Food was great, the fish loved it too.",
    name: "Wasantha Godage",
    detail: "Google · Family holiday",
    rating: 5,
  },
  {
    quote:
      "A Hidden Paradise by the River! Our stay at Araliya Villa was truly unforgettable. The peaceful setting, surrounded by nature and just steps away from the river, made it feel like a private sanctuary.",
    name: "855tharindun",
    detail: "Tripadvisor",
    rating: 5,
  },
  {
    quote:
      "From the moment we arrived, we were welcomed with warm hospitality and a peaceful atmosphere. The villa is spotless, beautifully maintained, and surrounded by lush greenery — the perfect place to relax and recharge.",
    name: "gimanthaj",
    detail: "Tripadvisor",
    rating: 5,
  },
  {
    quote:
      "The rooms were spacious, spotless, and tastefully decorated. The staff went above and beyond to ensure a comfortable and relaxing experience, always courteous and helpful.",
    name: "307dulanij",
    detail: "Tripadvisor",
    rating: 5,
  },
  {
    quote: "Beautiful place and friendly staff.",
    name: "Chamindu Baghya",
    detail: "Google · Family",
    rating: 5,
  },
];

const AUTOPLAY_MS = 6000;

function usePerView() {
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setPerView(3);
      else if (window.matchMedia("(min-width: 768px)").matches) setPerView(2);
      else setPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return perView;
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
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

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-[#c4a574]"
          aria-hidden
        >
          <path d="M10 1.5l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L10 13.8 4.9 16.6l1.2-5.5L2 7.3l5.6-.6L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function TestimonialsSection() {
  const perView = usePerView();
  const maxIndex = Math.max(0, reviews.length - perView);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const current = Math.min(index, maxIndex);

  const goPrev = useCallback(() => {
    setIndex((i) => (Math.min(i, maxIndex) <= 0 ? maxIndex : Math.min(i, maxIndex) - 1));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setIndex((i) => (Math.min(i, maxIndex) >= maxIndex ? 0 : Math.min(i, maxIndex) + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, maxIndex, current, goNext]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white text-[#0f1c1a]"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/55">
            Guest voices
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-script)] font-semibold text-[clamp(2.75rem,6vw,4.25rem)] leading-[1.1] text-[#0f1c1a]">
            Guest Testimonials
          </h2>
          <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/65 md:text-lg">
            Words from guests who stayed, celebrated, and explored with us.
          </p>
        </div>

        <div
          className="relative mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 48) return;
            if (delta < 0) goNext();
            else goPrev();
          }}
          aria-roledescription="carousel"
          aria-label="Guest testimonials"
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(-${(current * 100) / perView}%)`,
              }}
            >
              {reviews.map((review, reviewIndex) => {
                const visible =
                  reviewIndex >= current && reviewIndex < current + perView;
                return (
                  <div
                    key={review.name}
                    className="w-full shrink-0 px-4 md:w-1/2 lg:w-1/3 lg:px-5"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${reviewIndex + 1} of ${reviews.length}`}
                    aria-hidden={!visible}
                  >
                    <blockquote className="flex h-full flex-col rounded-[1.5rem] border border-[#0f1c1a]/10 bg-[#f7f7f5] p-7 md:p-8">
                      <Stars count={review.rating} />
                      <p className="mt-5 flex-1 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/75">
                        “{review.quote}”
                      </p>
                      <footer className="mt-8 border-t border-[#0f1c1a]/10 pt-5">
                        <cite className="not-italic font-[family-name:var(--font-jost)] text-[12px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a]">
                          {review.name}
                        </cite>
                        <p className="mt-1 font-[family-name:var(--font-jost)] text-xs font-light tracking-wide text-[#0f1c1a]/45">
                          {review.detail}
                        </p>
                      </footer>
                    </blockquote>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0f1c1a]/[0.07] text-[#0f1c1a] transition hover:bg-[#0f1c1a]/[0.14]"
              aria-label="Previous testimonials"
            >
              <ArrowIcon direction="left" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => {
                const isActive = dotIndex === current;
                return (
                  <button
                    key={dotIndex}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to testimonial ${dotIndex + 1}`}
                    onClick={() => setIndex(dotIndex)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-[#c4a574]"
                        : "w-2 bg-[#0f1c1a]/20 hover:bg-[#0f1c1a]/35"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0f1c1a]/[0.07] text-[#0f1c1a] transition hover:bg-[#0f1c1a]/[0.14]"
              aria-label="Next testimonials"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
