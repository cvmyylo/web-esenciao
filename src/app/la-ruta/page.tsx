"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LivingFrame } from "@/components/LivingFrame";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export default function LaRutaPage() {
  const { locale } = useLocale();
  const route = SITE_CONTENT[locale].route;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#222222]">
      <Navbar
        leftTone="light"
        rightTone="dark"
        switchAfterElementId="la-ruta-top-split"
      />
      <div
        className="pointer-events-none fixed top-0 right-0 z-40 hidden h-24 w-1/2 bg-gradient-to-b from-[#f2f2f2] via-[#f2f2f2]/90 to-transparent md:block"
        aria-hidden="true"
      />

      {/* Top 50/50 Split (Parallel to Central Immersion) */}
      <div
        id="la-ruta-top-split"
        className="grid min-h-screen grid-cols-1 md:grid-cols-2"
      >
        <aside className="relative h-[55vh] w-full md:sticky md:top-0 md:h-screen">
          <LivingFrame
            src="/images/split-route-forest.jpg"
            alt="Bosque templado nativo de araucarias bajo neblina en el sur de Chile"
            variant="b"
            priority
            className="h-full w-full"
          />
        </aside>

        <main className="px-6 pt-20 pb-20 md:px-14 md:pt-40 md:pb-24 lg:px-20">
          <div className="mx-auto max-w-[500px]">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#8c8c8c] uppercase">
              {route.kicker}
            </p>
            <h1 className="mt-4 font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[34px]">
              {route.heading}
            </h1>

            <p className="mt-7 font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a] md:text-[18px]">
              {route.summary}
            </p>

            <div className="mt-10 border-t border-[#dbdbdb] pt-8">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8c8c8c] uppercase">
                {route.inclusionsTitle}
              </p>
              <ul className="mt-5 space-y-3">
                {route.inclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-serif text-[16px] leading-[1.6] font-light text-[#333333]"
                  >
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-[#222222]/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-9 font-serif text-[18px] text-[#222222]">
              {route.price}
            </p>

            <div className="mt-8">
              <Link
                href="/reservas#solicitud"
                className="block w-full bg-[#222222] py-4 text-center font-mono text-[11px] tracking-[0.18em] text-[#f2f2f2] uppercase transition-opacity hover:opacity-85"
              >
                {route.bookButton}
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* Below the fold: 10 Chilean Territories Logbook (@la_ruta_de_vitino) */}
      <section className="border-t border-[#dbdbdb] bg-[#f2f2f2] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1160px]">
          <div className="max-w-[560px]">
            <h2 className="font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[34px]">
              {route.territoriesHeading}
            </h2>
            <p className="mt-5 font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a] md:text-[18px]">
              {route.territoriesIntro}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {route.territories.map((stop) => (
              <article
                key={stop.number}
                className="border-t border-[#222222]/30 pt-5"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c]">
                  {stop.number}
                </span>
                <h3 className="mt-2 font-serif text-[22px] font-light italic text-[#222222]">
                  {stop.region}
                </h3>
                <p className="mt-2 font-mono text-[10px] leading-[1.5] tracking-[0.1em] text-[#3a3a3a] uppercase">
                  {stop.element}
                </p>
                <p className="mt-3 font-serif text-[15px] leading-[1.6] font-light text-[#555555]">
                  {stop.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion (Central Immersion exact style) */}
      <section className="border-t border-[#dbdbdb] bg-[#f2f2f2] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[32px]">
            {route.faqHeading}
          </h2>

          <div className="mt-10 divide-y divide-[#dbdbdb] border-y border-[#dbdbdb]">
            {route.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 text-left transition-opacity hover:opacity-65"
                  >
                    <span className="font-serif text-[20px] font-light text-[#222222] md:text-[22px]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 font-mono text-[14px] text-[#666666]">
                      {isOpen ? "—" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-4 max-w-[680px] font-serif text-[17px] leading-[1.7] font-light text-[#444444]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
