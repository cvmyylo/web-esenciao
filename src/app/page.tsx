"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LivingFrame } from "@/components/LivingFrame";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export default function HomePage() {
  const { locale } = useLocale();
  const content = SITE_CONTENT[locale];

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#222222]">
      <Navbar leftTone="light" rightTone="light" invertOnHeroScroll />

      {/* 1. HERO: Full-viewport 50/50 split botanical macro frames (Central signature) */}
      <section className="relative grid h-[100svh] w-full grid-cols-1 md:grid-cols-2">
        <LivingFrame
          src="/images/hero-left-berries.jpg"
          alt="Bayas nativas chilenas silvestres en macrofotografía analógica"
          variant="a"
          priority
          className="h-[50svh] w-full md:h-full"
        />
        <LivingFrame
          src="/images/hero-right-flower-bw.jpg"
          alt="Flor silvestre nativa en alto contraste blanco y negro"
          variant="b"
          priority
          className="h-[50svh] w-full md:h-full"
        />

        {/* Subtle bottom corner coordinates & handle */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-6 text-[#f2f2f2] md:px-10 md:pb-8">
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-90 md:text-[11px]">
            {content.hero.location}
          </p>
          <a
            href="https://www.instagram.com/vitino_eo/"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto font-mono text-[10px] tracking-[0.18em] uppercase opacity-90 transition-opacity hover:opacity-55 md:text-[11px]"
          >
            {content.hero.handle}
          </a>
        </div>
      </section>

      {/* Main Editorial Monograph Flow */}
      <main className="mx-auto max-w-[1240px] px-6 md:px-12">
        {/* 2. Centered Vertical Territory Intro + Spine Frame 1 */}
        <section className="flex flex-col items-center pt-28 pb-24 text-center md:pt-40 md:pb-32">
          <h1 className="font-sans text-[19px] leading-[1.55] font-extralight tracking-[0.22em] text-[#222222] uppercase md:text-[26px]">
            {content.home.verticalLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div className="mt-20 w-[260px] md:mt-28 md:w-[280px]">
            <LivingFrame
              src="/images/spine-kelp-roots.jpg"
              alt="Cochayuyo y raíces costeras de Chile sobre roca volcánica"
              variant="a"
              className="aspect-square w-full"
            />
          </div>
        </section>

        {/* 3. Asymmetric Editorial Manifesto + Spine Frame 2 */}
        <section className="py-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-6 md:pr-8">
              <p className="font-serif text-[32px] leading-[1.18] font-light italic text-[#222222] md:text-[44px]">
                {content.home.manifestoQuote}
              </p>
              <p className="mt-8 max-w-[390px] font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a] md:ml-20 md:text-[18px]">
                {content.home.manifestoLeft}
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-12 md:mt-20 md:grid-cols-12">
            <div className="flex justify-center md:col-span-4 md:col-start-5">
              <LivingFrame
                src="/images/spine-hazelnut-pod.jpg"
                alt="Avellana silvestre y vaina orgánica del bosque chileno"
                variant="b"
                className="aspect-square w-[260px] md:w-[280px]"
              />
            </div>

            <div className="md:col-span-4 md:col-start-9 md:pl-6">
              <p className="max-w-[340px] font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a] md:text-[18px]">
                {content.home.manifestoRight}
              </p>
            </div>
          </div>
        </section>

        {/* 4. ESENCIA O (#historia) + Spine Frame 3 + Dual Underlined Links */}
        <section id="historia" className="scroll-mt-32 py-24 md:py-36">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
            <div className="md:col-span-5 md:pr-6">
              <h2 className="font-serif text-[26px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[30px]">
                {content.home.esenciaHeading}
              </h2>
              <p className="mt-8 font-serif text-[17px] leading-[1.7] font-light text-[#3a3a3a] md:text-[18px]">
                {content.home.esenciaP1}
              </p>
              <p className="mt-6 font-serif text-[17px] leading-[1.7] font-light text-[#3a3a3a] md:text-[18px]">
                {content.home.esenciaP2}
              </p>
            </div>

            <div className="flex items-end justify-center md:col-span-4 md:col-start-5 md:pt-28">
              <LivingFrame
                src="/images/spine-picoyo-plate.jpg"
                alt="Madera de picoyo fosilizada y bocado orgánico sobre cerámica artesanal"
                variant="a"
                className="aspect-square w-[260px] md:w-[280px]"
              />
            </div>
          </div>

          <div className="mt-20 flex items-center justify-between border-t border-[#dbdbdb] pt-10 md:mt-24">
            <Link href="/menu" className="editorial-link text-[#222222]">
              {content.home.experiencesCta}
            </Link>
            <Link href="/reservas" className="editorial-link text-[#222222]">
              {content.home.reservationsCta}
            </Link>
          </div>
        </section>

        {/* 5. LA RUTA (parallel to INVESTIGACIÓN) + Spine Frame 4 */}
        <section className="pt-12 pb-32 md:pt-20 md:pb-44">
          <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-12">
            <div className="order-2 flex justify-center md:order-1 md:col-span-4 md:col-start-5 md:pt-20">
              <LivingFrame
                src="/images/spine-araucania-flower.jpg"
                alt="Flor silvestre nativa de la Araucanía en macrofotografía"
                variant="b"
                className="aspect-square w-[260px] md:w-[280px]"
              />
            </div>

            <div className="order-1 md:order-2 md:col-span-4 md:col-start-9 md:pl-4">
              <h2 className="font-serif text-[26px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[30px]">
                {content.home.routeHeading}
              </h2>
              <p className="mt-8 font-serif text-[17px] leading-[1.7] font-light text-[#3a3a3a] md:text-[18px]">
                {content.home.routeP1}
              </p>
              <p className="mt-6 font-serif text-[17px] leading-[1.7] font-light text-[#3a3a3a] md:text-[18px]">
                {content.home.routeP2}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <Link href="/la-ruta" className="editorial-link text-[#222222]">
                  {content.home.routeCta}
                </Link>
                <a
                  href="https://www.instagram.com/la_ruta_de_vitino/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#8c8c8c]"
                >
                  {content.home.instagramCta}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
