import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RoomsGallery } from "@/components/rooms-gallery";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Rooms & Accommodation | Araliya Villa",
  description:
    "Double AC rooms at Araliya Villa—5 river view and 3 land view rooms by the Madu Ganga in Balapitiya.",
};

const roomFacts = [
  { label: "Room type", value: "Double / AC" },
  { label: "River view", value: "5 rooms" },
  { label: "Land view", value: "3 rooms" },
  { label: "Total", value: "8 rooms" },
] as const;

const rooms = [
  {
    name: "River View Double",
    tag: "5 rooms",
    text: "Double AC rooms looking toward the Madu Ganga. Wake to soft river light and unwind in cool comfort after a day on the water.",
    image: "/images/room-1.jpg",
    alt: "River view double AC room at Araliya Villa",
    details: ["Double bed", "Air conditioning", "River view", "5 rooms available"],
  },
  {
    name: "Land View Double",
    tag: "3 rooms",
    text: "Double AC rooms facing the land and villa grounds—calm interiors, cool nights, and easy access to the pool and gardens.",
    image: "/images/room-2.jpg",
    alt: "Land view double AC room at Araliya Villa",
    details: ["Double bed", "Air conditioning", "Land view", "3 rooms available"],
  },
] as const;

const amenities = [
  {
    title: "Air-conditioned rooms",
    text: "Cool, quiet nights after warm riverside days.",
  },
  {
    title: "Garden pool",
    text: "Swim and unwind among the palms and open grounds.",
  },
  {
    title: "On-site restaurant",
    text: "Meals for hotel guests and day visitors alike.",
  },
  {
    title: "Madu Ganga access",
    text: "Boat safaris and river moments just beyond the villa.",
  },
  {
    title: "Free parking & Wi-Fi",
    text: "Practical comforts that keep a stay easy from arrival.",
  },
  {
    title: "Warm hospitality",
    text: "Attentive service from the first greeting to checkout.",
  },
] as const;

const gallerySlides = [
  {
    src: "/images/room-1.jpg",
    alt: "River view double room at Araliya Villa",
    title: "River View",
    caption:
      "Soft morning light over the Madu Ganga from our double AC river rooms—quiet, cool, and close to the water.",
  },
  {
    src: "/images/room-2.jpg",
    alt: "Land view guest room interior",
    title: "Land View",
    caption:
      "Calm land-facing doubles looking toward the villa gardens—restful interiors after a day by the pool.",
  },
  {
    src: "/images/room-3.jpg",
    alt: "Comfortable guest accommodation",
    title: "Guest Stay",
    caption:
      "Thoughtful double AC rooms with attached bathrooms, made for unhurried nights in Balapitiya.",
  },
  {
    src: "/images/hero-pool.jpg",
    alt: "Garden pool at Araliya Villa",
    title: "Garden Pool",
    caption:
      "Swim among the palms between river moments—an easy pause steps from your room.",
  },
  {
    src: "/images/hero-img-1.jpg",
    alt: "Villa grounds and tropical surrounds",
    title: "Villa Grounds",
    caption:
      "Open grounds and tropical shade that keep a stay feeling warm, private, and unhurried.",
  },
  {
    src: "/images/hero-image-2.jpg",
    alt: "Araliya Villa exterior",
    title: "The Villa",
    caption:
      "A riverside home in Mahaladuwa—eight double AC rooms, hospitality close at hand.",
  },
] as const;

const stayNotes = [
  "8 double AC rooms — 5 river view, 3 land view",
  "Check-in from 14:00 · Check-out by 11:00",
  "Air-conditioned rooms with attached bathrooms",
  "Pool and restaurant open to hotel guests",
  "Boat safari and day-out packages on request",
] as const;

export default function RoomsPage() {
  const inquiryWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to inquire about rooms and accommodation.",
  );

  return (
    <>
      <section className="relative flex min-h-[52vh] flex-col overflow-hidden bg-[#0f1c1a] text-white">
        <Image
          src="/images/room-1.jpg"
          alt="Guest room at Araliya Villa"
          fill
          priority
          className="object-cover object-center"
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
            Rooms & Accommodation
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            Rest by the Madu Ganga
          </h1>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 pt-16 md:px-10 md:pt-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roomFacts.map((fact) => (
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

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              The stay
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight">
              Double AC rooms by the river
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              All rooms at Araliya Villa are double and air-conditioned—choose a
              river view overlooking the Madu Ganga or a land view toward the
              villa grounds.
            </p>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Eight rooms in total: five with river view and three with land
              view. Warm hospitality from arrival to a quiet evening after the
              pool or a boat safari.
            </p>
            <Link
              href="/booking"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
            >
              Reserve a Stay
            </Link>
          </div>

          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem]">
              <Image
                src="/images/room-2.jpg"
                alt="Calm guest room interior at Araliya Villa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#0f1c1a]/8 bg-white text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
                Our rooms
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
                River view or land view
              </h2>
            </div>
            <p className="max-w-sm font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-right md:text-base">
              Two double AC options—five rooms face the river, three face the
              land.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-8">
            {rooms.map((room) => (
              <article key={room.name} className="flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <p className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-[family-name:var(--font-jost)] text-[10px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a] backdrop-blur-sm">
                    {room.tag}
                  </p>
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide">
                  {room.name}
                </h3>
                <p className="mt-3 flex-1 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-[15px]">
                  {room.text}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#0f1c1a]/10 pt-5">
                  {room.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-center gap-2.5 font-[family-name:var(--font-jost)] text-sm font-light tracking-wide text-[#0f1c1a]/70"
                    >
                      <DoneIcon />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f5f4] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Gallery
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              A look inside the stay
            </h2>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/55 md:text-base">
              Rooms, pool, and grounds—browse the villa before you reserve.
            </p>
          </div>

          <div className="mt-12 md:mt-16">
            <RoomsGallery slides={gallerySlides} />
          </div>
        </div>
      </section>

      <section className="bg-white text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Included with your stay
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              Amenities that keep the day easy
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {amenities.map((item, index) => (
              <article
                key={item.title}
                className="border-t border-[#0f1c1a]/10 pt-6"
              >
                <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium tracking-[0.22em] text-[#c4a574]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-[15px]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1c1a] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-[1.75rem] md:order-1 md:aspect-[5/4] md:rounded-[2rem]">
            <Image
              src="/images/room-3.jpg"
              alt="Comfortable accommodation overlooking the grounds"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
              Practical details
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-white">
              What to expect
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/65">
              Eight double AC rooms in Mahaladuwa, Balapitiya—five with river
              view, three with land view—close to the Madu River safari and a
              short drive from the southern coast.
            </p>
            <ul className="mt-8 space-y-4">
              {stayNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/75"
                >
                  <DoneIcon light />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
            <div className="max-w-lg">
              <h2 className="font-[family-name:var(--font-script)] text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-white">
                Ready for a quiet night?
              </h2>
              <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                Reserve a room or message us to check availability.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] transition hover:bg-[#efe4d0]"
              >
                Reserve a Stay
              </Link>
              <SectionCta
                href={inquiryWhatsApp}
                tone="light"
                external
                className="sm:ml-2"
              >
                WhatsApp Inquiry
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
