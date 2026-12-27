"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LivingFrame } from "@/components/LivingFrame";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";

export default function ReservasPage() {
  const { locale } = useLocale();
  const content = SITE_CONTENT[locale];
  const res = content.reservations;

  const [selectedEdition, setSelectedEdition] = useState(res.editions[0].id);
  const [experience, setExperience] = useState("01");
  const [guests, setGuests] = useState("2");
  const [pairing, setPairing] = useState("equilibrio");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmationCode(code);
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2] text-[#222222]">
      {/* Left pane is paper (#f2f2f2 -> dark wordmark); Right pane is dark B&W flower (-> light nav) */}
      <Navbar leftTone="dark" rightTone="light" />
      <div
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-24 w-1/2 bg-gradient-to-b from-[#f2f2f2] via-[#f2f2f2]/90 to-transparent md:block"
        aria-hidden="true"
      />

      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left Scrollable Editorial Pane */}
        <main className="px-6 pt-32 pb-24 md:px-14 md:pt-40 md:pb-32 lg:px-20">
          <div className="mx-auto max-w-[490px]">
            <h1 className="font-serif text-[28px] font-light italic tracking-[0.06em] text-[#222222] uppercase md:text-[32px]">
              {res.heading}
            </h1>

            {/* Numbered experiences with Central-style hairlines */}
            <div className="mt-10">
              {res.experiences.map((exp) => (
                <Link
                  key={exp.number}
                  href={exp.href}
                  className="group block border-b border-[#222222]/45 py-7 transition-opacity hover:opacity-65"
                >
                  <p className="font-mono text-[11px] tracking-[0.15em] text-[#222222] uppercase">
                    {exp.number} {exp.title}
                  </p>
                  <p className="mt-3 font-serif text-[17px] leading-[1.55] font-light text-[#3a3a3a]">
                    {exp.summary}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex justify-end">
              <a href="#solicitud" className="editorial-link text-[#222222]">
                {res.bookNow}
              </a>
            </div>

            {/* Policy Block */}
            <section className="mt-20">
              <h2 className="font-serif text-[25px] font-light italic tracking-[0.06em] text-[#222222] uppercase">
                {res.policyHeading}
              </h2>
              <div className="mt-7 space-y-5 font-serif text-[17px] leading-[1.68] font-light text-[#3a3a3a]">
                <p>{res.policyP1}</p>
                <p>{res.policyP2}</p>
                <p>{res.policyP3}</p>
              </div>
            </section>

            {/* Clandestine Seat Request Form */}
            <section
              id="solicitud"
              className="mt-20 scroll-mt-28 border-t border-[#dbdbdb] pt-14"
            >
              <h2 className="font-serif text-[25px] font-light italic tracking-[0.06em] text-[#222222] uppercase">
                {res.formHeading}
              </h2>
              <p className="mt-4 font-serif text-[16px] leading-[1.6] font-light text-[#555555]">
                {res.formIntro}
              </p>

              {confirmationCode ? (
                <div className="mt-10 border border-[#222222] bg-[#f0efe9] p-8">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#222222] uppercase">
                    {res.confirmedTitle}
                  </p>
                  <p className="mt-4 font-serif text-[17px] leading-[1.65] font-light text-[#333333]">
                    {res.confirmedBody}
                  </p>
                  <div className="mt-6 border-t border-[#dbdbdb] pt-5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase">
                      {res.confirmedCodeLabel}
                    </p>
                    <p className="mt-1 font-mono text-[20px] tracking-[0.12em] text-[#222222]">
                      {confirmationCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmationCode(null);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setNotes("");
                    }}
                    className="editorial-link mt-8 text-[#222222]"
                  >
                    {res.confirmedReset}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-7">
                  {/* Upcoming Clandestine Editions */}
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase">
                      {res.fields.edition}
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {res.editions.map((ed) => {
                        const active = selectedEdition === ed.id;
                        return (
                          <button
                            key={ed.id}
                            type="button"
                            onClick={() => setSelectedEdition(ed.id)}
                            className={`border px-4 py-3.5 text-left transition-colors ${
                              active
                                ? "border-[#222222] bg-[#222222] text-[#f2f2f2]"
                                : "border-[#d4d4d0] bg-transparent text-[#222222] hover:border-[#222222]"
                            }`}
                          >
                            <span className="block font-mono text-[11px] tracking-[0.08em] uppercase">
                              {ed.dateLabel}
                            </span>
                            <span
                              className={`mt-1 block font-serif text-[14px] italic ${
                                active ? "text-[#d6d6d2]" : "text-[#555555]"
                              }`}
                            >
                              {ed.season}
                            </span>
                            <span
                              className={`mt-1.5 block font-mono text-[10px] tracking-[0.1em] uppercase ${
                                active ? "text-[#a8a8a3]" : "text-[#8c8c8c]"
                              }`}
                            >
                              {ed.seatsLeft} {res.seatsAvailable}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Experience & Guests */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="exp-select"
                        className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                      >
                        {res.fields.experience}
                      </label>
                      <select
                        id="exp-select"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="mt-2 w-full border-b border-[#222222]/50 bg-transparent py-2.5 font-serif text-[16px] text-[#222222] outline-none focus:border-[#222222]"
                      >
                        <option value="01">01 · 12 Tiempos ($115.000)</option>
                        <option value="02">02 · Inmersión + 12 Tiempos ($185.000)</option>
                        <option value="03">03 · Mesa Privada (8–14 pax)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guests-select"
                        className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                      >
                        {res.fields.guests}
                      </label>
                      <select
                        id="guests-select"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-2 w-full border-b border-[#222222]/50 bg-transparent py-2.5 font-serif text-[16px] text-[#222222] outline-none focus:border-[#222222]"
                      >
                        {["1", "2", "3", "4", "5", "6", "8–14 (Mesa Privada)"].map(
                          (n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  {/* Pairing */}
                  <div>
                    <label
                      htmlFor="pairing-select"
                      className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                    >
                      {res.fields.pairing}
                    </label>
                    <select
                      id="pairing-select"
                      value={pairing}
                      onChange={(e) => setPairing(e.target.value)}
                      className="mt-2 w-full border-b border-[#222222]/50 bg-transparent py-2.5 font-serif text-[16px] text-[#222222] outline-none focus:border-[#222222]"
                    >
                      <option value="raiz">
                        Raíz & Fermentos · Sin Alcohol ($42.000)
                      </option>
                      <option value="vinos">
                        Vinos Orgánicos de Territorio ($58.000)
                      </option>
                      <option value="equilibrio">
                        Equilibrio Esencia O ($52.000)
                      </option>
                      <option value="none">Sin maridaje</option>
                    </select>
                  </div>

                  {/* Guest Identity */}
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                      >
                        {res.fields.name}
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full border-b border-[#222222]/45 bg-transparent py-2 font-serif text-[17px] text-[#222222] outline-none focus:border-[#222222]"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="guest-email"
                          className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                        >
                          {res.fields.email}
                        </label>
                        <input
                          id="guest-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-1.5 w-full border-b border-[#222222]/45 bg-transparent py-2 font-serif text-[17px] text-[#222222] outline-none focus:border-[#222222]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="guest-phone"
                          className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                        >
                          {res.fields.phone}
                        </label>
                        <input
                          id="guest-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-1.5 w-full border-b border-[#222222]/45 bg-transparent py-2 font-serif text-[17px] text-[#222222] outline-none focus:border-[#222222]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guest-notes"
                        className="block font-mono text-[10px] tracking-[0.16em] text-[#8c8c8c] uppercase"
                      >
                        {res.fields.notes}
                      </label>
                      <textarea
                        id="guest-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={res.fields.notesPlaceholder}
                        className="mt-1.5 w-full resize-none border-b border-[#222222]/45 bg-transparent py-2 font-serif text-[16px] text-[#222222] placeholder:text-[#9c9c97] outline-none focus:border-[#222222]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer bg-[#222222] py-4 font-mono text-[11px] tracking-[0.18em] text-[#f2f2f2] uppercase transition-opacity hover:opacity-85"
                  >
                    {res.fields.submit}
                  </button>
                </form>
              )}
            </section>
          </div>
        </main>

        {/* Right Sticky Full-Height B&W Botanical Visual */}
        <aside className="relative h-[55vh] w-full md:sticky md:top-0 md:h-screen">
          <LivingFrame
            src="/images/hero-right-flower-bw.jpg"
            alt="Flor silvestre nativa chilena en blanco y negro"
            variant="b"
            priority
            className="h-full w-full"
          />
        </aside>
      </div>

      <Footer />
    </div>
  );
}
