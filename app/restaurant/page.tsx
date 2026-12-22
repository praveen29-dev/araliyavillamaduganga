import type { Metadata } from "next";
import Image from "next/image";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Restaurant | Araliya Villa",
  description:
    "Dine at Araliya Villa’s floating restaurant on the Madu Ganga—riverside meals for hotel guests and day visitors in Balapitiya.",
};

const highlights = [
  {
    index: "01",
    title: "Floating restaurant",
    text: "Sit out on the Madu Ganga in the villa’s floating restaurant, with the river and mangroves all around the table.",
  },
  {
    index: "02",
    title: "Riverside dining",
    text: "A second dining pavilion sits by the water, open to hotel guests and day visitors who want a relaxed meal by the river.",
  },
  {
    index: "03",
    title: "Easy with a stay",
    text: "Pair lunch or dinner with a room, a boat safari, or a quiet afternoon by the pool.",
  },
] as const;

export default function RestaurantPage() {
  const diningWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to inquire about the floating restaurant.",
  );

  return (
    <>
      <section className="relative flex min-h-[52vh] flex-col overflow-hidden bg-[#0f1c1a] text-white">
        <Image
          src="/images/hero-3.jpeg"
          alt="Floating restaurant on the Madu Ganga at Araliya Villa"
          fill
          priority
          className="object-cover object-[center_55%]"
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
            Restaurant
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            Dine on the Madu Ganga
          </h1>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Floating restaurant
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.15] tracking-tight">
              A table out on the river
            </h2>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Araliya Villa has a floating restaurant on the Madu Ganga. Meals
              are served over the water, with the river, mangroves, and villa
              grounds close at hand—welcoming hotel guests and day visitors
              alike.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:col-span-7 md:aspect-[5/4] md:rounded-[2rem]">
            <Image
              src="/images/hero-img-1.jpg"
              alt="Floating restaurant and riverside pavilion at Araliya Villa"
              fill
              className="object-cover object-[center_45%]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] pb-20 text-[#0f1c1a] md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3 md:px-10">
          {highlights.map((item) => (
            <div key={item.index}>
              <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#0f1c1a]/40">
                {item.index}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-script)] text-2xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-[#0f1c1a]/65">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0f1c1a] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
          <div className="max-w-lg">
            <h2 className="font-[family-name:var(--font-script)] text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-white">
              Join us on the river
            </h2>
            <p className="mt-3 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
              Message us to ask about the floating restaurant, or plan a visit
              with your stay.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SectionCta href={diningWhatsApp} tone="light" external>
              WhatsApp Inquiry
            </SectionCta>
            <SectionCta href="/contact" tone="light" className="sm:ml-2">
              Contact Us
            </SectionCta>
          </div>
        </div>
      </section>
    </>
  );
}
