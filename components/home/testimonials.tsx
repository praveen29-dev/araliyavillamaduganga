import { SectionCta } from "@/components/section-cta";

const reviews = [
  {
    quote:
      "A peaceful stay by the Madu Ganga. The rooms were cool and comfortable, and the staff made us feel genuinely welcome.",
    name: "Priya & Amal",
    detail: "Overnight stay",
    rating: 5,
  },
  {
    quote:
      "The boat safari was the highlight of our trip—beautiful scenery and a wonderful guide. We will be back with family.",
    name: "James R.",
    detail: "Boat safari guest",
    rating: 5,
  },
  {
    quote:
      "We hosted our day outing here and everything ran smoothly. Great facilities for groups and a lovely setting.",
    name: "Nadeesha F.",
    detail: "Day-out booking",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5 fill-[#0f1c1a]/35"
          aria-hidden
        >
          <path d="M10 1.5l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L10 13.8 4.9 16.6l1.2-5.5L2 7.3l5.6-.6L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function TestimonialsSection() {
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

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {reviews.map((review) => (
            <blockquote key={review.name} className="flex flex-col">
              <Stars count={review.rating} />
              <p className="mt-5 flex-1 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/75 md:text-lg">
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
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <SectionCta href="/contact" className="mt-0">
            Read More Reviews
          </SectionCta>
        </div>
      </div>
    </section>
  );
}
