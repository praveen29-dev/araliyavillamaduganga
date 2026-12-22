import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Us | Araliya Villa",
  description:
    "Araliya Villa is a private riverside stay in Mahaladuwa, Balapitiya—calm rooms, a garden pool, and the Madu Ganga just beyond the grounds.",
};

const values = [
  {
    index: "01",
    title: "Warm hospitality",
    text: "Couples, families, and groups are looked after with the same care—from the first greeting to a quiet evening in your room.",
  },
  {
    index: "02",
    title: "Life by the river",
    text: "The Madu Ganga sets the pace. Mangroves, boat safaris, and open water sit just beyond the villa.",
  },
  {
    index: "03",
    title: "Room to gather",
    text: "Weddings, day outings, and celebrations use the halls, restaurant, and riverside grounds for days that matter.",
  },
] as const;

const moments = [
  {
    href: "/rooms",
    title: "Stay",
    text: "Air-conditioned rooms for restful nights.",
    image: "/images/room-1.jpg",
    alt: "Guest room at Araliya Villa",
  },
  {
    href: "/boat-safari",
    title: "Drift",
    text: "A boat safari through the Madu Ganga.",
    image: "/images/hero-img-1.jpg",
    alt: "Araliya Villa boat on the Madu Ganga",
  },
  {
    href: "/weddings",
    title: "Celebrate",
    text: "Weddings and gatherings beside the river.",
    image: "/images/hero-img-3.jpg",
    alt: "Riverside celebration pavilion at Araliya Villa",
  },
  {
    href: "/restaurant",
    title: "Dine",
    text: "Meals for hotel guests and day visitors.",
    image: "/images/hero-image-2.jpg",
    alt: "Evening grounds beside the restaurant at Araliya Villa",
  },
] as const;

const placeNotes = [
  "Facing the Madu Ganga",
  "Garden pool and open grounds",
  "Restaurant on site",
  "Stays, day outs, and celebrations",
] as const;

export default function AboutPage() {
  const inquiryWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to know more about a stay.",
  );

  return (
    <>
      <section className="relative flex min-h-[52vh] flex-col overflow-hidden bg-[#0f1c1a] text-white">
        <Image
          src="/images/hero-img-1.jpg"
          alt="Araliya Villa on the banks of the Madu Ganga"
          fill
          priority
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />
        <div
          className="pointer-events-none absolute inset-3 z-20 border border-white/25 md:inset-4"
          aria-hidden
        />

        <SiteNav />

        <div className="relative z-10 mx-auto mt-auto flex w-full max-w-7xl flex-col items-center justify-end px-6 pb-16 pt-10 text-center md:px-10 md:pb-20">
          <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]">
            About Us
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            A private retreat by the Madu Ganga
          </h1>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Our story
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight">
              Hospitality shaped by the river
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Guests come for a quiet night, a day by the pool, a boat safari
              through the mangroves, or a celebration with the people they
              love. The villa is built for all of those rhythms.
            </p>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Air-conditioned rooms, a restaurant open to hotel guests and day
              visitors, and grounds that stay close to the water. Warm service
              is the constant—from arrival to the last evening.
            </p>
            <p className="mt-8 font-[family-name:var(--font-script)] text-2xl font-semibold text-[#0f1c1a]/80 md:text-3xl">
              Beautiful stay by the Madu Ganga
            </p>
          </div>

          <div className="md:col-span-7">
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem]">
                <Image
                  src="/images/hero-image-2.jpg"
                  alt="Evening light over the garden pool at Araliya Villa"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>
              <figcaption className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a] backdrop-blur-sm md:bottom-7 md:left-7">
                Garden pool · evening
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-t border-[#0f1c1a]/8 bg-white text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              What we hold
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              A stay that stays simple
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {values.map((value) => (
              <article
                key={value.index}
                className="border-t border-[#0f1c1a]/10 pt-6"
              >
                <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium tracking-[0.22em] text-[#c4a574]">
                  {value.index}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide">
                  {value.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-[15px]">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f5f4] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
                At the villa
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
                Four ways the day unfolds
              </h2>
            </div>
            <p className="max-w-sm font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-right md:text-base">
              Stay the night, drift the river, gather for a celebration, or
              sit down to a meal.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {moments.map((moment) => (
              <Link
                key={moment.href}
                href={moment.href}
                className="group relative aspect-[3/4] overflow-hidden rounded-[1.5rem]"
              >
                <Image
                  src={moment.image}
                  alt={moment.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10 transition duration-500 group-hover:from-black/80" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h3 className="font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide text-white">
                    {moment.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed text-white/75">
                    {moment.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1c1a] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <div>
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
              The setting
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-white">
              Mahaladuwa, Balapitiya
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/65">
              Southern Province, Sri Lanka. A riverside address a short ride
              from the Madu River safari, with the south coast within easy
              reach when you want the sea as well as the river.
            </p>
            <ul className="mt-8 space-y-3">
              {placeNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-center gap-3 font-[family-name:var(--font-jost)] text-sm font-light tracking-wide text-white/75"
                >
                  <span
                    className="h-1 w-1 shrink-0 rounded-full bg-[#e5d3b3]"
                    aria-hidden
                  />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem]">
            <Image
              src="/images/hero-img-3.jpg"
              alt="Riverside pavilion looking over the Madu Ganga"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
            <div className="max-w-lg">
              <h2 className="font-[family-name:var(--font-script)] text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-white">
                Come and stay awhile
              </h2>
              <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                Reserve a room, plan a day out, or ask about a celebration.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-[family-name:var(--font-jost)] text-[12px] font-medium tracking-wide text-[#0f1c1a] transition hover:bg-white/90"
              >
                Reserve a Stay
              </Link>
              <SectionCta href={inquiryWhatsApp} tone="light" external className="sm:ml-2">
                WhatsApp Inquiry
              </SectionCta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
