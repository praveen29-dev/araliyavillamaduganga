"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { HamburgerButton } from "@/components/hamburger-button";
import { whatsappUrl } from "@/lib/contact";
import { navLinks } from "@/lib/nav";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  extra?: React.ReactNode;
  hideFrom?: "lg" | "xl";
};

export function MobileMenu({
  open,
  onClose,
  extra,
  hideFrom = "xl",
}: MobileMenuProps) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const inquiryWhatsApp = whatsappUrl(
    "Hello Araliya Villa, I would like to make an inquiry.",
  );

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu fixed inset-0 z-[70] flex-col bg-[#0f1c1a] text-[#f5f0e8] ${
        open ? "flex" : "hidden"
      } ${hideFrom === "lg" ? "lg:hidden" : "xl:hidden"}`}
      role="dialog"
      aria-modal={open}
      aria-hidden={!open}
      aria-label="Site menu"
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          onClick={() => {
            if (pathname === "/") onClose();
          }}
          className="flex shrink-0 items-center"
          aria-label="Araliya Villa home"
        >
          <Image
            src="/images/logo.png"
            alt="Araliya"
            width={160}
            height={80}
            className="h-12 w-auto"
          />
        </Link>
        <HamburgerButton
          open
          onClick={onClose}
          controls="mobile-menu"
          className="text-white hover:bg-white/10"
        />
      </div>

      <nav className="flex-1 overflow-y-auto px-6 py-6 md:px-10">
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => {
                    if (pathname === link.href) onClose();
                  }}
                  className={`block py-3 font-[family-name:var(--font-jost)] text-[13px] font-medium uppercase tracking-[0.22em] transition ${
                    active
                      ? "text-[#e5d3b3]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {extra ? (
          <div
            className="mt-6 [&_a]:border-white/30 [&_a]:text-white [&_a]:hover:bg-white/10"
            onClick={onClose}
          >
            {extra}
          </div>
        ) : null}
      </nav>

      <div className="border-t border-white/10 px-6 py-6 md:px-10">
        <a
          href={inquiryWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] text-[#e5d3b3] transition hover:text-[#e5d3b3]/75"
        >
          WhatsApp Inquiry
          <span className="block h-px w-8 bg-[#e5d3b3]/50" aria-hidden />
        </a>
      </div>
    </div>
  );
}
