"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LivingFrame } from "@/components/LivingFrame";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export default function ContactoPage() {
  const { locale } = useLocale();
  const contact = SITE_CONTENT[locale].contact;

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#222222]">
      {/* Exact Central /contacto split: crimson macro left (-> light wordmark), paper right (-> dark nav) */}
      <Navbar leftTone="light" rightTone="dark" />
      <div
        className="pointer-events-none fixed top-0 right-0 z-40 hidden h-24 w-1/2 bg-gradient-to-b from-[#f2f2f2] via-[#f2f2f2]/90 to-transparent md:block"
        aria-hidden="true"
      />

      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left Sticky Crimson Botanical Visual */}
        <aside className="relative h-[50vh] w-full md:sticky md:top-0 md:h-screen">
          <LivingFrame
            src="/images/hero-left-berries.jpg"
            alt="Bayas silvestres del sur de Chile en macrofotografía analógica"
            variant="a"
            priority
            className="h-full w-full"
          />
        </aside>

        {/* Right Minimalist Editorial Contact Pane */}
        <main className="flex items-center px-6 py-20 md:px-16 md:py-36 lg:px-24">
          <div className="w-full max-w-[440px]">
            <h1 className="font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[34px]">
              {contact.heading}
            </h1>

            <div className="mt-12 space-y-10">
              {contact.blocks.map((block) => (
                <div key={block.label}>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#8c8c8c] uppercase">
                    {block.label}
                  </p>
                  <div className="mt-2.5 space-y-1">
                    {block.lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.text}
                          href={line.href}
                          target={
                            line.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            line.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="block w-fit font-serif text-[18px] leading-[1.6] font-light text-[#222222] transition-opacity hover:opacity-55"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <p
                          key={line.text}
                          className="font-serif text-[18px] leading-[1.6] font-light text-[#333333]"
                        >
                          {line.text}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-14 border-t border-[#dbdbdb] pt-8 font-serif text-[16px] leading-[1.68] font-light italic text-[#555555]">
              {contact.clandestineNote}
            </p>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
