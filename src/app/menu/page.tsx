"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LivingFrame } from "@/components/LivingFrame";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export default function MenuPage() {
  const { locale } = useLocale();
  const menu = SITE_CONTENT[locale].menu;
  const [activeCourse, setActiveCourse] = useState<string>("01");

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#222222]">
      {/* Inverted Central 50/50 split: dark amber pour on left (-> light wordmark), paper on right (-> dark nav) */}
      <Navbar leftTone="light" rightTone="dark" />
      <div
        className="pointer-events-none fixed top-0 right-0 z-40 hidden h-24 w-1/2 bg-gradient-to-b from-[#f2f2f2] via-[#f2f2f2]/90 to-transparent md:block"
        aria-hidden="true"
      />

      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left Sticky Full-Height Visual */}
        <aside className="relative h-[55vh] w-full md:sticky md:top-0 md:h-screen">
          <LivingFrame
            src="/images/split-menu-elixir.jpg"
            alt="Elixir botánico orgánico servido en copa de cristal sobre piedra basalto"
            variant="a"
            priority
            className="h-full w-full"
          />
        </aside>

        {/* Right Scrollable Tasting Menu Pane */}
        <main className="px-6 pt-20 pb-24 md:px-14 md:pt-40 md:pb-32 lg:px-20">
          <div className="mx-auto max-w-[500px]">
            <h1 className="font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[34px]">
              {menu.heading}
            </h1>

            <p className="mt-6 font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a] md:text-[18px]">
              {menu.subtitle}
            </p>

            <p className="mt-6 font-serif text-[17px] font-normal text-[#222222]">
              {menu.price}
            </p>

            {/* 12-Course Longitudinal Index */}
            <section className="mt-14 border-t border-[#dbdbdb] pt-10">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8c8c8c] uppercase">
                {menu.coursesLabel}
              </p>

              <div className="mt-6 divide-y divide-[#dbdbdb] border-y border-[#dbdbdb]">
                {menu.courses.map((course) => {
                  const isOpen = activeCourse === course.number;
                  return (
                    <div key={course.number} className="py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCourse(isOpen ? "" : course.number)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-baseline justify-between gap-4 text-left transition-opacity hover:opacity-70"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.14em] text-[#8c8c8c]">
                            {course.number}
                          </span>
                          <div>
                            <span className="block font-mono text-[10px] tracking-[0.15em] text-[#666666] uppercase">
                              {course.region}
                            </span>
                            <span className="mt-0.5 block font-serif text-[20px] font-light text-[#222222]">
                              {course.title}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-[12px] text-[#8c8c8c]">
                          {isOpen ? "—" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-3 pl-9 pr-4">
                          <p className="font-serif text-[16px] leading-[1.6] font-light text-[#3a3a3a]">
                            {course.description}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[#8c8c8c]">
                            <span className="font-serif text-[14px] italic">
                              {course.originNote}
                            </span>
                            <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
                              {course.coordinates}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Pairing Section (exact Central layout) */}
            <section className="mt-16 border-t border-[#dbdbdb] pt-12">
              <h2 className="font-serif text-[22px] font-light tracking-[0.14em] text-[#3a3a3a] uppercase">
                {menu.pairingHeading}
              </h2>

              <div className="mt-8 space-y-8">
                {menu.pairings.map((pairing) => (
                  <div key={pairing.title}>
                    <p className="font-mono text-[11px] tracking-[0.15em] text-[#222222] uppercase">
                      {pairing.title}
                    </p>
                    <p className="mt-2 font-serif text-[16px] leading-[1.65] font-light text-[#3a3a3a]">
                      {pairing.description}
                    </p>
                    <p className="mt-2 font-serif text-[15px] text-[#555555]">
                      {pairing.price}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Full-width Charcoal CTA matching Central's /menu button */}
            <div className="mt-14">
              <Link
                href="/reservas#solicitud"
                className="block w-full bg-[#222222] py-4 text-center font-mono text-[11px] tracking-[0.18em] text-[#f2f2f2] uppercase transition-opacity hover:opacity-85"
              >
                {menu.bookButton}
              </Link>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
