import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Pool & leisure",
    text: "Swim, unwind, and enjoy the grounds for a full day of easy leisure.",
    icon: "pool" as const,
  },
  {
    title: "Activities on site",
    text: "Spaces for games, gatherings, and relaxed outdoor time together.",
    icon: "activities" as const,
  },
  {
    title: "Groups & families",
    text: "Ideal for family outings, friends’ get-togethers, and small celebrations.",
    icon: "groups" as const,
  },
];

export function DayOutSection() {
  return (
    <section
      id="day-out"
      className="relative overflow-hidden bg-[#0f1c1a] text-[#f5f0e8]"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e5d3b3 1px, transparent 1px), linear-gradient(to bottom, #e5d3b3 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#e5d3b3]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-20 h-72 w-72 rounded-full bg-[#e5d3b3]/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-0 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        <Image
          src="/images/araliya.ico"
          alt=""
          width={640}
          height={640}
          className="h-[min(75vw,32rem)] w-[min(75vw,32rem)] object-contain opacity-40 brightness-0 invert md:h-[40rem] md:w-[40rem] lg:h-[48rem] lg:w-[48rem]"
          unoptimized
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
            Groups & families
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-script)] font-semibold text-[clamp(2.75rem,6vw,4.25rem)] leading-[1.1] text-[#e5d3b3]">
            Day-Out Experiences
          </h2>
          <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/70 md:text-lg">
            Bring your people together for a memorable day by the water—poolside
            leisure, open grounds, and facilities made for shared moments.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3 md:gap-6">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/10 p-7 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-500 hover:border-white/30 hover:bg-white/[0.14] md:p-8"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-transparent opacity-80"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#e5d3b3]/15 blur-2xl transition duration-500 group-hover:bg-[#e5d3b3]/25"
                aria-hidden
              />

              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-[#e5d3b3] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md">
                  <HighlightIcon type={item.icon} />
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-jost)] text-[12px] font-medium uppercase tracking-[0.22em] text-[#e5d3b3]">
                  {item.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/70 md:text-lg">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
          >
            Plan Your Day Out
          </Link>
        </div>
      </div>
    </section>
  );
}

function HighlightIcon({ type }: { type: "pool" | "activities" | "groups" }) {
  if (type === "pool") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <path
          d="M4 14c2.2-1.6 4.3-1.6 6.5 0s4.3 1.6 6.5 0M4 18c2.2-1.6 4.3-1.6 6.5 0s4.3 1.6 6.5 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M7 11V7.5A2.5 2.5 0 019.5 5h0A2.5 2.5 0 0112 7.5V11"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="7" r="1.6" fill="currentColor" />
      </svg>
    );
  }

  if (type === "activities") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <circle cx="9" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.5 18c.4-2.6 2.4-4 4.5-4s4.1 1.4 4.5 4M13.2 18c.3-1.8 1.6-2.9 3-2.9 1.5 0 2.7 1 3.1 2.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
