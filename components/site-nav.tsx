"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HamburgerButton } from "@/components/hamburger-button";
import { heroLeftLinks, heroRightLinks, navLinks } from "@/lib/nav";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const linkClass = scrolled
    ? "font-[family-name:var(--font-jost)] text-[10px] font-medium uppercase tracking-[0.16em] text-[#0f1c1a]/75 transition hover:text-[#0f1c1a] 2xl:text-[11px] 2xl:tracking-[0.2em]"
    : "font-[family-name:var(--font-jost)] text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 transition hover:text-white 2xl:text-[11px] 2xl:tracking-[0.2em]";

  return (
    <header
      className={`hero-nav fixed inset-x-0 top-0 z-50 px-6 transition-[background-color,box-shadow,padding,backdrop-filter] duration-300 md:px-10 ${
        scrolled
          ? "border-b border-[#0f1c1a]/08 bg-[#f7f7f5]/95 py-3 shadow-[0_8px_30px_rgba(15,28,26,0.08)] backdrop-blur-md md:py-3.5"
          : "bg-transparent pt-6 md:pt-8"
      }`}
    >
      <nav className="mx-auto flex max-w-[90rem] items-center justify-between gap-3">
        <ul className="hidden flex-1 flex-wrap items-center justify-end gap-x-4 gap-y-2 xl:flex 2xl:gap-x-6">
          {heroLeftLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="hero-logo mx-auto flex shrink-0 items-center xl:mx-6"
          aria-label="Araliya Villa home"
        >
          <Image
            src="/images/logo.png"
            alt="Araliya"
            width={200}
            height={100}
            className={`w-auto transition-[height] duration-300 ${
              scrolled ? "h-11 md:h-12" : "h-14 md:h-16"
            }`}
            priority
          />
        </Link>

        <ul className="hidden flex-1 flex-wrap items-center justify-start gap-x-4 gap-y-2 xl:flex 2xl:gap-x-6">
          {heroRightLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <HamburgerButton
          open={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          controls="mobile-menu"
          className={`absolute right-0 top-1/2 -translate-y-1/2 xl:hidden ${
            scrolled
              ? "text-[#0f1c1a] hover:bg-[#0f1c1a]/5"
              : "text-white hover:bg-white/10"
          }`}
        />
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className={`absolute inset-x-4 top-full z-40 mt-3 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-sm border p-6 backdrop-blur-md md:inset-x-10 xl:hidden ${
            scrolled
              ? "border-[#0f1c1a]/10 bg-[#f7f7f5]/95"
              : "border-white/20 bg-black/80"
          }`}
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-[family-name:var(--font-jost)] text-[12px] font-medium uppercase tracking-[0.18em] transition ${
                    scrolled
                      ? "text-[#0f1c1a]/80 hover:text-[#0f1c1a]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
