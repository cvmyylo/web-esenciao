"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export function Footer() {
  const { locale } = useLocale();
  const footer = SITE_CONTENT[locale].footer;

  return (
    <footer className="w-full bg-[#222222] text-[#e8e8e6]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-6 py-16 md:grid-cols-3 md:gap-8 md:px-12 md:py-20">
        {/* Column 1: Archival navigation links */}
        <div className="flex flex-col gap-3">
          {footer.col1Links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="w-fit font-sans text-[12px] font-light tracking-[0.04em] text-[#d4d4d0] transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
          <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-[#8c8c8c] uppercase">
            {footer.credit}
          </p>
        </div>

        {/* Column 2: Social & location */}
        <div className="flex flex-col gap-2.5 md:items-center md:text-center">
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/vitino_eo/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.16em] text-[#f2f2f2] uppercase transition-opacity hover:opacity-60"
            >
              @VITINO_EO
            </a>
            <span className="text-[#666666]">·</span>
            <a
              href="https://www.instagram.com/la_ruta_de_vitino/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.16em] text-[#f2f2f2] uppercase transition-opacity hover:opacity-60"
            >
              @LA_RUTA_DE_VITINO
            </a>
          </div>
          <p className="mt-1 font-sans text-[12px] font-light text-[#bdbdb8]">
            {footer.address}
          </p>
          <a
            href="mailto:reservas@esenciao.cl"
            className="font-sans text-[12px] font-light text-[#bdbdb8] transition-opacity hover:opacity-60"
          >
            {footer.contactLine}
          </a>
        </div>

        {/* Column 3: Service hours */}
        <div className="flex flex-col gap-1.5 md:items-end md:text-right">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase">
            {footer.scheduleTitle}
          </p>
          {footer.scheduleLines.map((line) => (
            <p
              key={line}
              className="font-sans text-[12px] font-light text-[#d4d4d0]"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
