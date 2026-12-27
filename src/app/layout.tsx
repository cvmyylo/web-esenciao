import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Space_Mono } from "next/font/google";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ESENCIA O · Cenas Clandestinas Orgánicas · 12 Tiempos por Vitiño",
  description:
    "Un recorrido longitudinal por el origen orgánico de Chile. Cenas clandestinas de 12 tiempos lideradas por Vitiño (@vitino_eo) en mesa secreta de 14 cupos.",
  openGraph: {
    title: "ESENCIA O · Cenas Clandestinas Orgánicas · 12 Tiempos",
    description:
      "La alimentación es la base para cuidar la naturaleza. 12 tiempos, 12 territorios orgánicos de Chile en mesa secreta.",
    type: "website",
    locale: "es_CL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-[#f2f2f2] text-[#222222] antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
