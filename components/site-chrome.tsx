"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AuthNavButton } from "@/components/auth-nav-button";
import { HamburgerButton } from "@/components/hamburger-button";
import { MobileMenu } from "@/components/mobile-menu";
import { SiteFooter } from "@/components/site-footer";
import { navLinks } from "@/lib/nav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (isHome) {
    return <>{children}</>;
  }

  const usesOverlayNav =
    pathname === "/about" ||
    pathname === "/rooms" ||
    pathname === "/boat-safari" ||
    pathname === "/weddings" ||
    pathname === "/restaurant" ||
    pathname === "/contact";

  if (usesOverlayNav) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7f7f5]">
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Araliya Villa home">
            <Image
              src="/images/logo.png"
              alt="Araliya"
              width={140}
              height={70}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-x-4 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-700 lg:flex xl:gap-x-5">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    active
                      ? "text-zinc-900"
                      : "hover:text-zinc-900"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <AuthNavButton />
          </nav>

          <HamburgerButton
            open={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            controls="mobile-menu"
            className="-mr-2 text-zinc-800 hover:bg-zinc-100 lg:hidden"
          />
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        extra={<AuthNavButton />}
        hideFrom="lg"
      />

      <main className="flex-1">{children}</main>

      <SiteFooter />
    </div>
  );
}
