import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Weddings & Events | Araliya Villa",
  description:
    "Weddings, gatherings, and corporate events at Araliya Villa in Balapitiya—riverside halls, garden grounds, and warm hospitality by the Madu Ganga.",
};

const occasions = [
  {
    name: "Weddings",
    tag: "Ceremonies & receptions",
    text: "Say your vows by the river or celebrate in our halls—garden settings, floral poruwa moments, and a team that keeps the day feeling effortless.",
    image: "/images/wedding-1.jpg",
    alt: "Wedding ceremony at Araliya Villa",
    details: ["Riverside ceremony spaces", "Reception halls", "Guest rooms nearby"],
  },
  {
    name: "Corporate functions",
    tag: "Meetings & gatherings",
    text: "Host company days, dinners, and team celebrations in a venue that feels professional yet welcoming, with space for every part of the programme.",
    image: "/images/wedding-2.jpg",
    alt: "Corporate event hall at Araliya Villa",
    details: ["Flexible hall layouts", "On-site dining", "Parking on grounds"],
  },
  {
    name: "Family celebrations",
    tag: "Milestones that matter",
    text: "Anniversaries, birthdays, and reunions by the Madu Ganga—quiet grounds, thoughtful hospitality, and a setting that puts everyone at ease.",
    image: "/images/wedding-3.jpg",
    alt: "Banquet tables set for a family celebration",
    details: ["Intimate or larger groups", "Garden and hall options", "Day-out packages"],
  },
] as const;

const reasons = [
  {
    index: "01",
    title: "Riverside setting",
    text: "Celebrate with the Madu Ganga as your backdrop—open air, soft light, and a sense of place guests remember.",
  },
  {
    index: "02",
    title: "Halls & open grounds",
    text: "Indoor banquet spaces and outdoor gardens give you room for ceremonies, receptions, and corporate programmes.",
  },
  {
    index: "03",
    title: "Warm coordination",
    text: "From welcome drinks to the last farewell, our team looks after timing, comfort, and the small details.",
  },
  {
    index: "04",
    title: "Stay the night",
    text: "Couple and guest rooms on site mean the celebration can flow naturally into a calm overnight stay.",
  },
] as const;

const spaces = [
  {
    title: "Garden ceremony",
    text: "Poruwa and outdoor vows beside the water.",
    image: "/images/wedding-img.jpg",
    alt: "Decorated garden wedding pavilion at Araliya Villa",
  },
  {
    title: "Reception hall",
    text: "Elegant indoor spaces for dining and dancing.",
    image: "/images/wedding-2.jpg",
    alt: "Decorated reception hall at Araliya Villa",
  },
  {
    title: "Banquet dining",
    text: "Tables dressed for milestones and company nights.",
    image: "/images/wedding-3.jpg",
    alt: "Banquet dining setup at Araliya Villa",
  },
] as const;

const details = [
  "Weddings, anniversaries, and family gatherings",
  "Corporate functions and day programmes",
  "Halls that accommodate large celebrations",
  "Restaurant, pool, and guest rooms on site",
] as const;

const stories = [
  {
    name: "Priya & Amal",
    role: "Wedding guests",
    title: "Garden Reception",
    quote:
      "Araliya Villa made our celebration feel effortless. The halls, riverside setting, and warm team turned our day into something we will always remember.",
  },
  {
    name: "Nadeesha F.",
    role: "Corporate host",
    title: "Company Function",
    quote:
      "Our corporate gathering ran smoothly from start to finish. The venue felt professional yet welcoming, with space that suited every part of the day.",
  },
  {
    name: "James R.",
    role: "Family celebration",
    title: "Anniversary Lunch",
    quote:
      "A beautiful place for family milestones. Quiet grounds, thoughtful hospitality, and a setting that made everyone feel at ease.",
  },
] as const;

export default function WeddingsPage() {
  const eventsWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to inquire about weddings and events.",
  );

  return (
    <>
      <section className="relative flex min-h-[52vh] flex-col overflow-hidden bg-[#0f1c1a] text-white">
        <Image
          src="/images/wedding-img.jpg"
          alt="Wedding pavilion overlooking the Madu Ganga at Araliya Villa"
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
            Weddings & Events
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            Celebrate by the Madu Ganga
          </h1>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              The venue
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight">
              A riverside place for occasions
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Araliya Villa brings together ceremony gardens, banquet halls, and
              open grounds beside the Madu Ganga—so your celebration can move
              naturally from vows to dinner to an easy overnight stay.
            </p>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Whether you are planning a wedding, a company function, or a
              family milestone, we keep the day warm, organised, and unhurried.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
            >
              Plan Your Event
            </Link>
          </div>

          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2rem]">
              <Image
                src="/images/wedding-1.jpg"
                alt="Couple celebrating at Araliya Villa"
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
                What we host
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
                Weddings, work days, and family milestones
              </h2>
            </div>
            <p className="max-w-sm font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-right md:text-base">
              Three ways to gather—each with halls, grounds, and hospitality
              close to the river.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
            {occasions.map((item) => (
              <article key={item.name} className="flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <p className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-[family-name:var(--font-jost)] text-[10px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a] backdrop-blur-sm">
                    {item.tag}
                  </p>
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide">
                  {item.name}
                </h3>
                <p className="mt-3 flex-1 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-[15px]">
                  {item.text}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#0f1c1a]/10 pt-5">
                  {item.details.map((detail) => (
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
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Why celebrate here
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              Everything in one riverside place
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {reasons.map((item) => (
              <article
                key={item.index}
                className="border-t border-[#0f1c1a]/10 pt-6"
              >
                <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium tracking-[0.22em] text-[#c4a574]">
                  {item.index}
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

      <section className="bg-white text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
                Spaces
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
                Gardens, halls, and banquet light
              </h2>
            </div>
            <p className="max-w-sm font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/60 md:text-right md:text-base">
              Choose the setting that fits your day—or combine them.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {spaces.map((space) => (
              <div
                key={space.title}
                className="group relative aspect-[3/4] overflow-hidden rounded-[1.5rem]"
              >
                <Image
                  src={space.image}
                  alt={space.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h3 className="font-[family-name:var(--font-jost)] text-lg font-semibold tracking-wide text-white">
                    {space.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed text-white/75">
                    {space.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Guest voices
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.15] tracking-tight">
              Stories from celebrations here
            </h2>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {stories.map((story) => (
              <blockquote key={story.name} className="flex flex-col">
                <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.18em] text-[#c4a574]">
                  {story.title}
                </p>
                <p className="mt-4 flex-1 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/75 md:text-base">
                  “{story.quote}”
                </p>
                <footer className="mt-8 border-t border-[#0f1c1a]/10 pt-5">
                  <cite className="not-italic font-[family-name:var(--font-jost)] text-[12px] font-medium uppercase tracking-[0.18em] text-[#0f1c1a]">
                    {story.name}
                  </cite>
                  <p className="mt-1 font-[family-name:var(--font-jost)] text-xs font-light tracking-wide text-[#0f1c1a]/45">
                    {story.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1c1a] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-[1.75rem] md:order-1 md:aspect-[5/4] md:rounded-[2rem]">
            <Image
              src="/images/wedding-2.jpg"
              alt="Event hall prepared for a celebration at Araliya Villa"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
              Plan with us
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-white">
              Tell us about your day
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/65">
              Share your date, guest count, and the kind of celebration you have
              in mind—we will help shape the halls, gardens, and hospitality
              around it.
            </p>
            <ul className="mt-8 space-y-4">
              {details.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/75"
                >
                  <DoneIcon light />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
              >
                View Guest Rooms
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
            <div className="max-w-lg">
              <h2 className="font-[family-name:var(--font-script)] text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-white">
                Ready to celebrate here?
              </h2>
              <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                Message us to inquire about weddings and events.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={eventsWhatsApp}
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
