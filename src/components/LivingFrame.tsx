import React from "react";

interface LivingFrameProps {
  src: string;
  alt: string;
  variant?: "a" | "b";
  className?: string;
  priority?: boolean;
  overlayOpacity?: number;
}

/**
 * Evokes Central Restaurante's looping 16mm/35mm macro botanical film frames
 * using bespoke photography, ultra-slow organic drift, and subtle analog grain.
 */
export function LivingFrame({
  src,
  alt,
  variant = "a",
  className = "",
  priority = false,
  overlayOpacity = 0.08,
}: LivingFrameProps) {
  return (
    <div className={`relative overflow-hidden bg-[#161616] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={`h-full w-full object-cover select-none ${
          variant === "a" ? "animate-botanical-a" : "animate-botanical-b"
        }`}
      />
      <div
        className="film-grain absolute inset-0"
        style={{ opacity: overlayOpacity }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15"
        aria-hidden="true"
      />
    </div>
  );
}
