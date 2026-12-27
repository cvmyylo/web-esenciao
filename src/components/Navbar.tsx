"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./Wordmark";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export interface NavbarProps {
  /** Tone of the left wordmark on desktop over the top of the page */
  leftTone?: "light" | "dark";
  /** Tone of the right nav links on desktop over the top of the page */
  rightTone?: "light" | "dark";
  /** When true (homepage), switches both sides to dark after scrolling past the 100vh hero */
  invertOnHeroScroll?: boolean;
  /** Optional DOM element ID whose bottom edge triggers switching both header tones to dark */
  switchAfterElementId?: string;
}

export function Navbar({
  leftTone = "dark",
  rightTone = "dark",
  invertOnHeroScroll = false,
  switchAfterElementId,
}: NavbarProps) {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const content = SITE_CONTENT[locale];
  const [pastThreshold, setPastThreshold] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!invertOnHeroScroll && !switchAfterElementId) {
      return;
    }

    const onScroll = () => {
      if (switchAfterElementId) {
        const el = document.getElementById(switchAfterElementId);
        if (el) {
          const rect = el.getBoundingClientRect();
          setPastThreshold(rect.bottom <= 72);
          return;
        }
      }
      const threshold = window.innerHeight - 64;
      setPastThreshold(window.scrollY > threshold);
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [invertOnHeroScroll, switchAfterElementId]);

  const effectiveLeftTone =
    (invertOnHeroScroll || switchAfterElementId) && pastThreshold
      ? "dark"
      : leftTone;
  const effectiveRightTone =
    (invertOnHeroScroll || switchAfterElementId) && pastThreshold
      ? "dark"
      : rightTone;

  const hasPaperBar =
    (invertOnHeroScroll || switchAfterElementId) && pastThreshold;

  const leftColor =
    effectiveLeftTone === "light" ? "text-[#f7f7f5]" : "text-[#222222]";
  const rightColor =
    effectiveRightTone === "light" ? "text-[#f7f7f5]" : "text-[#222222]";

  const navItems = [
    { label: content.nav.history, href: "/#historia" },
    { label: content.nav.menu, href: "/menu" },
    { label: content.nav.reservations, href: "/reservas" },
    { label: content.nav.contact, href: "/contacto" },
  ];

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-colors duration-300 md:px-10 md:py-6 ${
          hasPaperBar
            ? "bg-[#f2f2f2]/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        {/* Left: Wordmark */}
        <Link
          href="/"
          className={`pointer-events-auto transition-colors duration-300 ${leftColor} hover:opacity-70`}
          aria-label="Esencia O — Inicio"
        >
          <Wordmark className="h-[26px] w-auto md:h-[32px]" />
        </Link>

        {/* Right: Desktop Navigation + Globe Language Selector */}
        <nav
          aria-label="Primary"
          className={`pointer-events-auto hidden items-center gap-8 md:flex transition-colors duration-300 ${rightColor}`}
        >
          {navItems.map((item) => {
            const isActive =
              item.href !== "/#historia" && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[11px] tracking-[0.16em] uppercase transition-opacity duration-200 hover:opacity-55 ${
                  isActive ? "border-b border-current pb-0.5" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Central-style globe icon with clean ESP/ENG switcher */}
          <div className="relative flex items-center gap-1.5 pl-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              className="h-[17px] w-[17px] opacity-90"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.5" />
              <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
              <line x1="2.5" y1="12" x2="21.5" y2="12" />
              <path d="M4.2 7.5C6.5 8.5 9.2 9 12 9C14.8 9 17.5 8.5 19.8 7.5" />
              <path d="M4.2 16.5C6.5 15.5 9.2 15 12 15C14.8 15 17.5 15.5 19.8 16.5" />
            </svg>
            <select
              aria-label="Seleccionar idioma"
              value={locale}
              onChange={(e) => setLocale(e.target.value as "es" | "en")}
              className="cursor-pointer appearance-none bg-transparent pr-1 font-mono text-[10px] tracking-[0.14em] uppercase outline-none"
            >
              <option value="es" className="bg-[#222222] text-[#f2f2f2]">
                ESP
              </option>
              <option value="en" className="bg-[#222222] text-[#f2f2f2]">
                ENG
              </option>
            </select>
          </div>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setOpenPath(mobileOpen ? null : pathname)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className={`pointer-events-auto flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase md:hidden ${
            mobileOpen ? "text-[#f2f2f2]" : leftColor
          }`}
        >
          <span>{mobileOpen ? "CERRAR" : "MENÚ"}</span>
          <span className="flex flex-col gap-1">
            <span
              className={`block h-px w-4 bg-current transition-transform ${
                mobileOpen ? "translate-y-[2.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-current transition-transform ${
                mobileOpen ? "-translate-y-[2.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#222222] px-8 pt-28 pb-10 text-[#f2f2f2] md:hidden">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenPath(null)}
                className="font-serif text-4xl font-light italic tracking-wide text-[#f2f2f2] transition-opacity hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/la-ruta"
              onClick={() => setOpenPath(null)}
              className="font-serif text-4xl font-light italic tracking-wide text-[#f2f2f2] transition-opacity hover:opacity-60"
            >
              {content.nav.route}
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-6 font-mono text-[11px] tracking-[0.16em] uppercase">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLocale("es")}
                className={locale === "es" ? "border-b border-white pb-0.5" : "opacity-50"}
              >
                ESP
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={locale === "en" ? "border-b border-white pb-0.5" : "opacity-50"}
              >
                ENG
              </button>
            </div>
            <a
              href="https://www.instagram.com/vitino_eo/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-75"
            >
              @VITINO_EO
            </a>
          </div>
        </div>
      )}
    </>
  );
}
