"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { LightRays } from "@/components/magicui/light-rays";

const img = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export function ClipTextHero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="relative flex min-h-[100svh] flex-col place-content-center overflow-hidden grain"
      style={{ background: "#11100c" }}
    >
      {/* Subtle texture overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 60% at 60% 40%, rgba(201,168,106,0.06) 0%, transparent 70%)`,
        }}
        aria-hidden
      />

      {/* Magic UI — rayos de luz bronce */}
      <LightRays
        color="rgba(201,168,106,0.16)"
        count={6}
        blur={44}
        length="82vh"
        speed={16}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 text-xs uppercase tracking-[0.35em]"
          style={{ color: "#c9a86a", fontFamily: "var(--font-body)" }}
        >
          Zapallar · Litoral Central
        </motion.p>

        {/* Main title — type-first, monumental */}
        <h1
          className="font-display leading-[0.88] tracking-tight text-balance"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.5rem, 12vw, 11rem)",
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="block font-light"
            style={{ color: "#f4efe6" }}
          >
            Donde el
          </motion.span>

          {/* "océano" — clip-text image inside the glyph */}
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
            className="relative block select-none"
            style={{
              backgroundImage: `url("${img("photo-1505118380757-91f5f5632de0", 1200)}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              fontStyle: "italic",
              fontWeight: 500,
            } as React.CSSProperties}
          >
            océano
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
            className="block font-light"
            style={{ color: "#f4efe6" }}
          >
            marca el ritmo.
          </motion.span>
        </h1>
      </div>
    </div>
  );
}
