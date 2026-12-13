import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Boat Safari | Araliya Villa",
  description:
    "Nearly 2-hour Madu Ganga boat safari from Araliya Villa—64 islands, Kothduwa temple, Satha Paha Duwa, Cinnamon Island, fish therapy, and more.",
};

const highlights = [
  "Nearly 2-hour boat ride across Madu Ganga",
  "Visit historic Kothduwa Raja Maha Viharaya",
  "See mangroves and related animal species",
  "Stop at Satha Paha Duwa and Cinnamon Island",
] as const;

const facts = [
  {
    label: "Duration",
    value: "Nearly 2 hours",
  },
  {
    label: "Islands",
    value: "64 on Madu Ganga",
  },
  {
    label: "From Colombo",
    value: "About 1–2 hours",
  },
  {
    label: "Access",
    value: "Closest from Kurundugahahetekma",
  },
] as const;

const places = [
  {
    step: "01",
    name: "Mangroves & wildlife",
    area: "Madu Ganga wetlands",
    text: "Drift through mangrove channels and watch for the animal species that live among the roots and quiet waterways of Madu Ganga.",
    image: "/images/hero-img-1.jpg",
    alt: "Boat ride through Madu Ganga mangrove wetlands",
  },
  {
    step: "02",
    name: "Kothduwa Raja Maha Viharaya",
    area: "Historic island temple",
    text: "Visit the historic Kothduwa Raja Maha Viharaya, a sacred island temple set among the trees—one of the most memorable stops on the river.",
    image: "/images/hero-img-3.jpg",
    alt: "Kothduwa Raja Maha Viharaya on Madu Ganga",
  },
  {
    step: "03",
    name: "Satha Paha Duwa",
    area: "Island stop",
    text: "See and visit Satha Paha Duwa, another distinctive island along the Madu Ganga route, with time to explore and take in the river views.",
    image: "/images/hero-2.jpeg",
    alt: "Satha Paha Duwa island visit on Madu Ganga",
  },
  {
    step: "04",
    name: "Cinnamon Island",
    area: "Spice industry & free tea",
    text: "Learn about the cinnamon industry on Cinnamon Island—see how cinnamon is prepared locally—and enjoy a free cinnamon tea during your stop.",
    image: "/images/hero-3.jpeg",
    alt: "Cinnamon Island stop on the Madu Ganga boat safari",
  },
  {
    step: "05",
    name: "Fish therapy",
    area: "River experience",
    text: "Try fish therapy on the safari—a popular riverside experience where tiny fish gently nibble as you relax at the water’s edge.",
    image: "/images/hero-4.jpeg",
    alt: "Fish therapy experience during Madu Ganga boat safari",
  },
  {
    step: "06",
    name: "Prawn traps",
    area: "Traditional fishing",
    text: "View traditional prawn traps along the Madu Ganga and see how local fishing methods still shape life on the river.",
    image: "/images/hero-image-2.jpg",
    alt: "Traditional prawn traps along Madu Ganga",
  },
] as const;

const inclusions = [
  "Safety jackets provided for everyone on the boat",
  "Free cinnamon tea at Cinnamon Island",
  "Fish therapy experience",
  "Viewing prawn traps along the river",
  "Opportunity to take beautiful photos",
  "Guided visit to key Madu Ganga islands",
] as const;

export default function BoatSafariPage() {
  const safariWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to inquire about the Madu Ganga boat safari.",
  );

  return (
    <>
      <section className="relative flex min-h-[52vh] flex-col overflow-hidden bg-[#0f1c1a] text-white">
        <Image
          src="/images/hero-img-1.jpg"
          alt="Madu Ganga boat safari near Araliya Villa"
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
            Signature experience
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            Madu Ganga Boat Safari
          </h1>
        </div>
      </section>

      <section className="bg-[#f3f5f4] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-t border-[#0f1c1a]/10 pt-5"
              >
                <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.22em] text-[#c4a574]">
                  {fact.label}
                </p>
                <p className="mt-3 font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide text-[#0f1c1a]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 md:grid-cols-2 md:gap-16 md:px-10 md:pb-28">
          <div>
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              On the water
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight">
              Closest from the Kurundugahahetekma entrance
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/75 md:text-lg">
              Reach us in about 1–2 hours from Colombo. Araliya Villa is the
              closest place from the Kurundugahahetekma highway entrance—an easy
              base for a nearly two-hour Madu Ganga boat ride through islands,
              mangroves, and riverside culture.
            </p>
            <div className="mt-8">
              <a
                href={safariWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>

          <ul className="space-y-5 border-t border-[#0f1c1a]/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70 md:text-lg"
              >
                <DoneIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Madu Ganga places
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight">
              Places you visit on the boat ride
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-lg">
              From mangroves and Kothduwa temple to Satha Paha Duwa, Cinnamon
              Island, fish therapy, and prawn traps—step by step on the river.
            </p>
          </div>

          <div className="mt-16 space-y-16 md:mt-20 md:space-y-24">
            {places.map((place, index) => {
              const imageFirst = index % 2 === 0;

              return (
                <article
                  key={place.step}
                  className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
                >
                  <div
                    className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem] ${
                      imageFirst ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <Image
                      src={place.image}
                      alt={place.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={index === 0}
                    />
                    <p className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-[family-name:var(--font-jost)] text-[10px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a] backdrop-blur-sm md:left-5 md:top-5">
                      Step {place.step}
                    </p>
                  </div>

                  <div className={imageFirst ? "md:order-2" : "md:order-1"}>
                    <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#c4a574]">
                      {place.area}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-script)] text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.15] tracking-tight">
                      {place.name}
                    </h3>
                    <p className="mt-5 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/65 md:text-lg">
                      {place.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Included on the ride
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              Comfort, safety, and river moments
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-t border-[#0f1c1a]/10 pt-5 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70"
              >
                <DoneIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0f1c1a] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <div>
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
              Plan your ride
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-white">
              Easy to add to any stay
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/65">
              Join the Madu Ganga boat safari from Araliya Villa—ideal with an
              overnight stay or a day out. Safety jackets are provided for
              everyone on the boat, with plenty of chances for beautiful photos
              along the way.
            </p>
            <div className="mt-10">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
              >
                View Rooms
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem]">
            <Image
              src="/images/hero-img-1.jpg"
              alt="Guests on a Madu Ganga boat near Araliya Villa"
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
                Ready to ride Madu Ganga?
              </h2>
              <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                Message us to book the nearly two-hour boat safari.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={safariWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] transition hover:bg-[#efe4d0]"
              >
                WhatsApp Inquiry
              </a>
              <SectionCta href="/contact" tone="light" className="sm:ml-2">
                Contact Us
              </SectionCta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function DoneIcon({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        light ? "bg-[#e5d3b3] text-[#0f1c1a]" : "bg-[#0f1c1a] text-white"
      }`}
      aria-hidden
    >
      <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none">
        <path
          d="M4.5 10.5 8 14l7.5-8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
