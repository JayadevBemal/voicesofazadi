"use client";

import { useState } from "react";

interface FighterImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function FighterImage({ src, alt, className = "" }: FighterImageProps) {
  const [hasError, setHasError] = useState(false);

  const initials = alt
    .split(" ")
    .filter((word) => word.length > 2 || alt.split(" ").length <= 2)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE8D8] via-[#E5DBC4] to-[#D8CBB0] text-[#5C492E] select-none overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        {/* Decorative Double Museum Frame */}
        <div className="absolute inset-2.5 border border-[#8C734B]/30 rounded-lg pointer-events-none" />
        <div className="absolute inset-3.5 border border-[#8C734B]/15 rounded-md pointer-events-none" />

        {/* Subtle Emblem */}
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#7A623E] font-semibold mb-1">
          Swatantra Archive
        </span>
        <span className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold tracking-wider text-[#3F311D]">
          {initials || "SB"}
        </span>
        <span className="mt-1.5 px-2 py-0.5 text-[9px] uppercase tracking-widest border-t border-[#8C734B]/30 text-[#6E5736]">
          Archival Plate
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}