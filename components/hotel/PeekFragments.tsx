"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const img = (id: string, w = 800, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const fragments = [
  { id: "photo-1505118380757-91f5f5632de0", word: "Mar", alt: "Océano frente a Casa Marea" },
  { id: "photo-1582719478250-c89cae4dc85b", word: "Refugio", alt: "Suite de lujo Casa Marea" },
  { id: "photo-1414235077428-338989a2e8c0", word: "Mesa", alt: "Mesa del chef Casa Marea" },
];

export function PeekFragments() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="mx-auto w-full max-w-7xl px-6 pb-20 pt-10 sm:px-10"
      style={{ background: "#f4efe6" }}
    >
      <div
        className="flex items-end gap-2 sm:gap-3"
        style={{ height: "clamp(200px, 35vw, 360px)" }}
      >
        {fragments.map((f, i) => {
          const isHovered = hoveredIdx === i;
          const isOtherHovered = hoveredIdx !== null && !isHovered;

          const flexGrow = shouldReduceMotion ? 1 : isHovered ? 2.8 : isOtherHovered ? 0.7 : 1;

          return (
            <motion.div
              key={f.id}
              animate={{ flexGrow }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(i)}
              onBlur={() => setHoveredIdx(null)}
              className="relative cursor-pointer overflow-hidden rounded-2xl"
              style={{
                height: "100%",
                minWidth: 0,
                flexShrink: 1,
                boxShadow: isHovered
                  ? "0 12px 40px rgba(34,31,26,0.16)"
                  : "0 4px 16px rgba(34,31,26,0.08)",
                transition: "box-shadow 0.4s ease",
              }}
              tabIndex={0}
              aria-label={f.alt}
            >
              <Image
                src={img(f.id)}
                alt={f.alt}
                fill
                sizes="(max-width: 768px) 33vw, 25vw"
                className="object-cover transition duration-700"
                style={{
                  filter: isHovered ? "saturate(1.1) brightness(1.02)" : "saturate(0.72) brightness(0.96)",
                  transform: isHovered ? "scale(1.04)" : "scale(1)",
                  transition: "filter 0.5s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                }}
              />
              {/* Overlay — lighter on hover */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: "rgba(244,239,230,0.28)",
                  opacity: isHovered ? 0 : 1,
                }}
                aria-hidden
              />
              {/* Word label */}
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <span
                  className="text-xs uppercase tracking-[0.25em]"
                  style={{
                    color: isHovered ? "#ffffff" : "#221f1a",
                    opacity: isHovered ? 1 : 0.7,
                    transition: "opacity 0.3s, color 0.3s",
                    fontFamily: "var(--font-body)",
                    textShadow: isHovered ? "0 1px 8px rgba(0,0,0,0.35)" : "none",
                  }}
                >
                  {f.word}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
