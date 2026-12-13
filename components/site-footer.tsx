import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/lib/nav";
import { whatsappUrl } from "@/lib/contact";

const exploreLinks = navLinks.filter((link) =>
  ["/", "/about", "/rooms", "/gallery", "/booking"].includes(link.href),
);

const experienceLinks = navLinks.filter((link) =>
  ["/boat-safari", "/weddings", "/restaurant", "/contact"].includes(link.href),
);

export function SiteFooter() {
  const year = new Date().getFullYear();
  const inquiryWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to make an inquiry.",
  );

  return (
    <footer className="relative overflow-hidden bg-[#0f1c1a] text-[#f5f0e8]">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(229,211,179,0.1),_transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 md:px-10 md:pt-24">
        <div className="flex flex-col gap-12 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between md:gap-16 md:pb-16">
          <div className="max-w-md">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5d3b3]/70">
              Araliya Villa
            </p>
            <Link href="/" className="mt-5 inline-block" aria-label="Araliya Villa home">
              <Image
                src="/images/logo.png"
                alt="Araliya"
                width={180}
                height={90}
                className="h-14 w-auto md:h-16"
              />
            </Link>
            <p className="mt-6 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/60 md:text-lg">
              A private retreat by the Madu Ganga—calm stays, warm hospitality,
              and experiences shaped by the river and the Indian Ocean.
            </p>
          </div>

          <a
            href={inquiryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#e5d3b3] transition hover:text-[#e5d3b3]/75 md:self-end"
          >
            WhatsApp Inquiry
            <span
              className="block h-px w-8 bg-[#e5d3b3]/50 transition-all duration-300 group-hover:w-12 group-hover:bg-[#e5d3b3]"
              aria-hidden
            />
          </a>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-3 md:gap-10 md:py-16">
          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Experiences" links={experienceLinks} />

          <div>
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#e5d3b3]/80">
              Visit
            </p>
            <ul className="mt-6 space-y-4 font-[family-name:var(--font-jost)] text-sm font-light leading-relaxed tracking-wide text-white/60">
              <li>Madu Ganga, Balapitiya</li>
              <li>Southern Province, Sri Lanka</li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#e5d3b3]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="transition hover:text-[#e5d3b3]"
                >
                  Reserve a Stay
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-[family-name:var(--font-jost)] text-xs font-light tracking-wide text-white/40">
            © {year} Araliya Villa. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-script)] font-semibold text-lg tracking-wide text-[#e5d3b3]/85 md:text-xl">
            Beautiful Stay by the Madu Ganga
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#e5d3b3]/80">
        {title}
      </p>
      <ul className="mt-6 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-[family-name:var(--font-jost)] text-sm font-light tracking-wide text-white/60 transition hover:text-[#e5d3b3]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
