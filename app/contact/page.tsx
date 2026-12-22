import type { Metadata } from "next";
import Image from "next/image";
import { SectionCta } from "@/components/section-cta";
import { SiteNav } from "@/components/site-nav";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us | Araliya Villa",
  description:
    "Contact Araliya Villa in Mahaladuwa, Balapitiya—ask about rooms, boat safaris, dining, weddings, and day visits by the Madu Ganga.",
};

const visitNotes = [
  "Madu Ganga, Balapitiya",
  "Southern Province, Sri Lanka",
  "Rooms, dining, boat safari, and celebrations",
] as const;

export default function ContactPage() {
  const inquiryWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to make an inquiry.",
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
            Contact Us
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-script)] text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.08] tracking-tight">
            We would love to hear from you
          </h1>
        </div>
      </section>

      <section className="bg-[#f7f7f5] text-[#0f1c1a]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <div>
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/45">
              Visit
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.15] tracking-tight">
              Mahaladuwa, Balapitiya
            </h2>
            <p className="mt-6 max-w-md font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70">
              Ask about a stay, a day by the pool, a Madu Ganga boat safari, the
              restaurant, or a celebration. We will help you plan the visit.
            </p>
            <ul className="mt-8 space-y-3 font-[family-name:var(--font-jost)] text-sm font-light tracking-wide text-[#0f1c1a]/70">
              {visitNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.75rem] bg-[#0f1c1a] px-8 py-10 text-white md:rounded-[2rem] md:px-10 md:py-12">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/80">
              Message us
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-script)] text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-tight">
              WhatsApp is the fastest way to reach the villa
            </h2>
            <p className="mt-4 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/65">
              Send your dates, guest count, or the experience you have in mind.
              We will reply with availability and next steps.
            </p>
            <div className="mt-8">
              <SectionCta href={inquiryWhatsApp} tone="light" external>
                WhatsApp Inquiry
              </SectionCta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
