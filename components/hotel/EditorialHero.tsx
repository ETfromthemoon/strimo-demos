"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import styles from "./hotel.module.css";
import { SectionLabel } from "./SectionLabel";

const HERO_POSTER = "/videos/hotel-hero-poster.jpg";
const HERO_VIDEO = "/videos/hotel-hero.mp4";
const OCEAN_IMG =
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=82";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function EditorialHero() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      style={{ background: "#0c0f12" }}
    >
      {/* ── Background: video costero ambiental (loop, muted) ──
          Reduced-motion → poster estático. El poster es el LCP en ambos casos. */}
      <div className="absolute inset-0">
        {reduced ? (
          <Image
            src={HERO_POSTER}
            alt="Costa del Pacífico — Casa Marea Zapallar"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        ) : (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Left-heavy dark gradient so text on left reads on any image */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(12,15,18,0.92) 0%, rgba(12,15,18,0.62) 55%, rgba(12,15,18,0.18) 100%)",
        }}
        aria-hidden
      />
      {/* Bottom dark fade into next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, #0c0f12, transparent)" }}
        aria-hidden
      />

      {/* Subtle grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
        aria-hidden
      />

      {/* ── Main content layer ── */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-6 pb-10 pt-28 sm:px-10 sm:pt-32">

        {/* Title block + decorative column */}
        <div className="flex flex-1 items-end justify-between">

          {/* Left: typography */}
          <div className="max-w-2xl">
            {/* Kicker — etiqueta de sección con cuadrado indicador (T1) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-8"
            >
              <SectionLabel>Zapallar · Litoral Central</SectionLabel>
            </motion.div>

            {/* Title — 3-line blur-in stagger */}
            <h1
              className="leading-[0.88] tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.4rem, 10vw, 9.5rem)",
              }}
            >
              <motion.span
                className="block font-light"
                style={{ color: "#f0ece3" }}
                initial={reduced ? false : { opacity: 0, y: 48, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 0.08 }}
              >
                Donde el
              </motion.span>

              {/* "océano" — clip-text with ocean image */}
              <motion.span
                className="relative block select-none"
                style={
                  {
                    backgroundImage: `url("${OCEAN_IMG}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center 35%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    fontStyle: "italic",
                    fontWeight: 600,
                    filter: "brightness(1.15) saturate(1.4)",
                  } as React.CSSProperties
                }
                initial={reduced ? false : { opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 0.18 }}
              >
                océano
              </motion.span>

              <motion.span
                className="block font-light"
                style={{ color: "#f0ece3" }}
                initial={reduced ? false : { opacity: 0, y: 48, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 0.28 }}
              >
                marca el ritmo.
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              className="mt-8 max-w-sm leading-relaxed"
              style={{
                color: "rgba(240,236,227,0.62)",
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
              }}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduced ? 0 : 0.44 }}
            >
              Catorce suites con vista al Pacífico. Diseño que desaparece en el paisaje.
            </motion.p>

            {/* Glass CTA panel */}
            <motion.div
              className={`relative mt-10 inline-flex items-center gap-4 rounded-2xl px-5 py-4 ${styles.glassPanel} ${styles.glassSheen}`}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduced ? 0 : 0.58 }}
            >
              <button
                type="button"
                className="rounded-xl px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] transition hover:opacity-90 active:scale-95"
                style={{ background: "#c9a86a", color: "#0c0f12" }}
                onClick={() =>
                  document
                    .getElementById("reservar")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Reservar ahora
              </button>
              <a
                href="#suites"
                className="text-xs uppercase tracking-[0.18em] transition hover:opacity-100"
                style={{ color: "rgba(240,236,227,0.65)" }}
              >
                Ver suites →
              </a>
            </motion.div>
          </div>

          {/* Right: bronze drop column — desktop only */}
          <div
            className="hidden lg:flex flex-col items-center gap-3 pb-4"
            aria-hidden
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`${styles.drop} ${styles.dropFall}`}
                style={{
                  width: i === 2 ? 7 : i === 1 || i === 3 ? 5 : 3,
                  height: i === 2 ? 7 : i === 1 || i === 3 ? 5 : 3,
                  animationDelay: `${i * 0.36}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom: hairline + awards */}
        <div className="mt-12">
          <motion.div
            className="h-px"
            style={{
              background: "rgba(240,236,227,0.1)",
              transformOrigin: "left",
            }}
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: reduced ? 0 : 0.62 }}
          />
          <motion.p
            className="mt-4 text-[0.62rem] uppercase tracking-[0.28em]"
            style={{
              color: "rgba(240,236,227,0.28)",
              fontFamily: "var(--font-body)",
            }}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.78 }}
          >
            Relais &amp; Châteaux · 4,9 / 5 · "Best Boutique Hotel" Travel + Leisure Chile 2024
            · Tatler Hotels 2024
          </motion.p>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: reduced ? 0 : 1.1 }}
        aria-hidden
      >
        <div
          className="h-10 w-px"
          style={{
            background:
              "linear-gradient(to bottom, rgba(201,168,106,0.55), transparent)",
          }}
        />
        <span
          className="text-[0.55rem] uppercase tracking-[0.32em]"
          style={{ color: "rgba(201,168,106,0.45)" }}
        >
          Scroll
        </span>
      </motion.div>
    </div>
  );
}
