"use client";

import type { ReactNode, CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";
import { clp } from "@/lib/utils";
import type { BookingConfig } from "@/components/booking/types";

import { ChapterIndex } from "@/components/vina/ChapterIndex";
import { AnnataNumbers } from "@/components/vina/AnnataNumbers";
import { VintageTimeline } from "@/components/vina/VintageTimeline";
import { ExperienceRail } from "@/components/vina/ExperienceRail";
import { TastingTable } from "@/components/vina/TastingTable";
import { CursorGlow } from "@/components/vina/CursorGlow";
import styles from "@/components/vina/vina.module.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

const theme = {
  "--bg": "#2a0f14",
  "--fg": "#e8e0d2",
  "--accent": "#b8893f",
} as CSSProperties;

const img = (id: string, w = 1600, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const booking: BookingConfig = {
  dateMode: "single",
  dateLabel: "Fecha de la visita",
  controls: [
    {
      id: "experiencia",
      kind: "select",
      label: "Experiencia",
      options: [
        { value: "tour", label: "Tour & Cata Clásica", hint: `${clp(28000)} p/p` },
        { value: "premium", label: "Cata Premium Reserva", hint: `${clp(45000)} p/p` },
        { value: "maridaje", label: "Almuerzo Maridaje", hint: `${clp(72000)} p/p` },
      ],
    },
    {
      id: "horario",
      kind: "timeslot",
      label: "Horario",
      slots: ["11:00", "12:30", "15:00", "16:30", "17:30"],
    },
    {
      id: "personas",
      kind: "counter",
      label: "Personas",
      min: 1,
      max: 12,
      defaultValue: 2,
      unitSingular: "persona",
      unitPlural: "personas",
    },
  ],
  submitLabel: "Reservar experiencia",
  confirmationNoun: "Reserva",
  codePrefix: "VA",
  confirmationNote:
    "Te enviamos la confirmación y cómo llegar a tu correo. Reagenda gratis hasta 24 h antes.",
};

const CHAPTER_IDS = [
  "cap-origen",
  "cap-valle",
  "cap-vendimia",
  "cap-experiencias",
  "cap-cifras",
  "cap-reservar",
];

const NAV_H = "64px";

function useActiveChapter(): [number, number] {
  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = CHAPTER_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = CHAPTER_IDS.indexOf(entry.target.id);
            if (idx !== -1) {
              setActiveChapter(idx);
              setProgress(idx / (CHAPTER_IDS.length - 1));
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return [activeChapter, progress];
}

type SnapContainerProps = { children: ReactNode; reduceMotion: boolean };

function SnapContainer({ children, reduceMotion }: SnapContainerProps) {
  return (
    <div
      style={
        reduceMotion
          ? undefined
          : ({
              overflowY: "scroll",
              height: "100svh",
              scrollSnapType: "y mandatory",
              scrollBehavior: "smooth",
            } as CSSProperties)
      }
    >
      {children}
    </div>
  );
}

export default function VinaDemo() {
  const shouldReduceMotion = useReducedMotion();
  const reduced = shouldReduceMotion ?? false;
  const [activeChapter, progress] = useActiveChapter();

  return (
    <div
      className={`${display.variable} ${body.variable} relative`}
      style={{ ...theme, background: "#2a0f14", color: "#e8e0d2" }}
    >
      {/* Amber cursor spotlight */}
      <CursorGlow />

      {/* Fixed chapter navigation */}
      <ChapterIndex activeChapter={activeChapter} progress={progress} />

      <SnapContainer reduceMotion={reduced}>

        {/* ══════════════════════════════════════════════════
            00 · ORIGEN — Hero full-bleed con ken-burns
        ══════════════════════════════════════════════════ */}
        <section
          id="cap-origen"
          aria-label="Capítulo 00: Origen"
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
            height: "100svh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            background: "#2a0f14",
            paddingTop: NAV_H,
          } as CSSProperties}
        >
          {/* Ken-burns background — full saturation */}
          <div
            className={`absolute inset-0 ${!reduced ? styles.kenBurns : ""}`}
            style={{ willChange: "transform" }}
          >
            <Image
              src={img("photo-1506377247377-2a5b3b417ebb", 2200, 82)}
              alt="Viñedos de Alieris al atardecer"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Radial vignette — heavy on edges, light at center */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(42,15,20,0.18) 0%, rgba(42,15,20,0.55) 70%, rgba(42,15,20,0.88) 100%)",
            }}
            aria-hidden
          />
          {/* Bottom fade */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{ background: "linear-gradient(to top, #2a0f14, transparent)" }}
            aria-hidden
          />

          {/* Year watermark */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: reduced ? 0.09 : 0.1 }}
            transition={{ duration: 1.8, delay: 0.7 }}
            className="pointer-events-none absolute inset-x-0 bottom-[4%] z-[2] select-none text-center"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(4rem, 18vw, 16rem)",
              color: "#b8893f",
              lineHeight: 1,
            }}
            aria-hidden
          >
            1936
          </motion.span>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-8 sm:px-10">
            {/* Kicker */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              className="mb-5 text-[0.65rem] uppercase tracking-[0.42em]"
              style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
            >
              00 · Origen · Valle de Colchagua
            </motion.p>

            {/* Title — blur-in stagger */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 12vw, 10rem)",
                lineHeight: 0.9,
              }}
            >
              <motion.span
                className="block"
                style={{ color: "#e8e0d2", fontWeight: 300 }}
                initial={reduced ? false : { opacity: 0, y: 40, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              >
                Viña
              </motion.span>
              <motion.span
                className="block italic"
                style={{ color: "#e8e0d2", fontWeight: 400 }}
                initial={reduced ? false : { opacity: 0, y: 40, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: EASE, delay: 0.48 }}
              >
                Alieris
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.72 }}
              className="mt-7 text-base"
              style={{ color: "rgba(232,224,210,0.72)", fontFamily: "var(--font-body)" }}
            >
              Cuatro generaciones · Colchagua
            </motion.p>

            {/* Hairline */}
            <motion.div
              className={styles.hairline}
              style={{ width: "5rem", marginTop: "1.75rem" }}
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.88 }}
            />

            {/* Glass CTA panel */}
            <motion.div
              className={`relative mt-7 inline-flex items-center gap-4 rounded-2xl px-5 py-3.5 ${styles.glassPanel} ${styles.glassSheen}`}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.0 }}
            >
              <a
                href="#cap-reservar"
                className="rounded-xl px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition hover:opacity-90"
                style={{ background: "#b8893f", color: "#1a0810" }}
              >
                Planifica tu visita
              </a>
              <span
                className="text-xs uppercase tracking-[0.15em]"
                style={{ color: "rgba(232,224,210,0.55)", fontFamily: "var(--font-body)" }}
              >
                {reduced ? "↓ Continúa" : "Desliza ↓"}
              </span>
            </motion.div>
          </div>

          {/* Amber drop column — right side */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`${styles.drop} ${styles.dropFall}`}
                style={{
                  width: i === 2 ? 6 : i === 1 || i === 3 ? 4 : 3,
                  height: i === 2 ? 6 : i === 1 || i === 3 ? 4 : 3,
                  animationDelay: `${i * 0.38}s`,
                }}
              />
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            01 · EL VALLE — imagen full-bleed + glass text panel
        ══════════════════════════════════════════════════ */}
        <section
          id="cap-valle"
          aria-label="Capítulo 01: El Valle"
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
            height: "100svh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            overflow: "hidden",
            background: "#1e0a0f",
            paddingTop: NAV_H,
          } as CSSProperties}
        >
          <Image
            src={img("photo-1474722883778-792e7990302f", 2000, 82)}
            alt="Valle de Colchagua con viñedos y montañas en otoño"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ opacity: 0.78 }}
          />
          {/* Gradient vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(30,10,15,0.95) 0%, rgba(30,10,15,0.28) 55%, rgba(30,10,15,0.1) 100%)",
            }}
            aria-hidden
          />
          <div
            className="absolute inset-x-0 top-0 h-20"
            style={{ background: "linear-gradient(to bottom, rgba(30,10,15,0.7), transparent)" }}
            aria-hidden
          />

          {/* Glass text panel */}
          <div className="relative z-10 px-8 pb-14 sm:px-14 sm:pb-20">
            <motion.div
              className={`relative inline-block max-w-xl rounded-3xl p-8 sm:p-10 ${styles.glassPanel} ${styles.glassSheen}`}
              initial={reduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p
                className="mb-3 text-[0.65rem] uppercase tracking-[0.32em]"
                style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
              >
                01 · El Valle
              </p>
              <h2
                className="leading-none text-balance"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                  color: "#e8e0d2",
                  fontWeight: 300,
                }}
              >
                450–680 m s.n.m.
              </h2>

              {/* Hairline */}
              <motion.div
                className={styles.hairline}
                style={{ marginTop: "1.25rem", marginBottom: "1.25rem" }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              />

              <p
                className="max-w-sm text-sm leading-relaxed"
                style={{ color: "rgba(232,224,210,0.72)", fontFamily: "var(--font-body)" }}
              >
                Suelo rojo de arcilla, noches frías del Pacífico y 280 hectáreas de terruño único.
                La amplitud térmica es el secreto de nuestra complejidad aromática.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            02 · VENDIMIA — glass container alrededor del timeline
        ══════════════════════════════════════════════════ */}
        <section
          id="cap-vendimia"
          aria-label="Capítulo 02: Vendimia"
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
            height: "100svh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden",
            background: "#2a0f14",
            paddingTop: NAV_H,
          } as CSSProperties}
        >
          {/* Warm radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 75% 50%, rgba(184,137,63,0.1) 0%, transparent 60%)",
            }}
            aria-hidden
          />

          <div className="relative z-10 px-8 sm:px-14 flex flex-col h-full justify-center">
            {/* Header */}
            <motion.div
              className="mb-8"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <p
                className="mb-2 text-[0.65rem] uppercase tracking-[0.32em]"
                style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
              >
                02 · Vendimia / Proceso
              </p>
              <h2
                className="leading-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  color: "#e8e0d2",
                  fontWeight: 300,
                }}
              >
                De la cepa a la copa, sin atajos.
              </h2>
            </motion.div>

            {/* Timeline inside glass wrapper */}
            <motion.div
              className={`relative rounded-3xl p-6 sm:p-8 overflow-auto ${styles.glass}`}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            >
              <VintageTimeline isVertical={false} />
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            03 · EXPERIENCIAS — glass rail con cards mejoradas
        ══════════════════════════════════════════════════ */}
        <section
          id="cap-experiencias"
          aria-label="Capítulo 03: Experiencias"
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
            height: "100svh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            overflow: "hidden",
            background: "#1e0a0f",
            paddingTop: NAV_H,
          } as CSSProperties}
        >
          {/* Warm glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 20% 65%, rgba(184,137,63,0.09) 0%, transparent 55%)",
            }}
            aria-hidden
          />

          <div className="relative z-10 px-8 sm:px-14 pt-8 pb-4 shrink-0">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <p
                className="mb-2 text-[0.65rem] uppercase tracking-[0.32em]"
                style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
              >
                03 · Experiencias
              </p>
              <h2
                className="leading-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  color: "#e8e0d2",
                  fontWeight: 300,
                }}
              >
                Enoturismo
              </h2>
            </motion.div>
          </div>

          <div className="relative z-10 flex-1 overflow-x-auto overflow-y-hidden">
            <ExperienceRail isVertical={false} />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            04 · CIFRAS — glass panel alrededor de stats
        ══════════════════════════════════════════════════ */}
        <section
          id="cap-cifras"
          aria-label="Capítulo 04: Cifras"
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
            height: "100svh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden",
            background: "#2a0f14",
            paddingTop: NAV_H,
          } as CSSProperties}
        >
          {/* Large decorative watermark "04" */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
            aria-hidden
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(12rem, 45vw, 44rem)",
                color: "#b8893f",
                lineHeight: 1,
                opacity: 0.045,
              }}
            >
              04
            </span>
          </div>

          <div className="relative z-10 px-8 sm:px-14">
            <motion.p
              className="mb-8 text-[0.65rem] uppercase tracking-[0.32em]"
              style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              Cifras de la viña
            </motion.p>

            {/* Glass panel wrapping stats */}
            <motion.div
              className={`relative rounded-3xl px-8 py-10 sm:px-12 sm:py-12 ${styles.glassPanel} ${styles.glassSheen}`}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              <AnnataNumbers isVertical={false} />
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            05 · RESERVAR — TastingTable (glass panel interno)
        ══════════════════════════════════════════════════ */}
        <div
          style={{
            scrollSnapAlign: reduced ? undefined : "start",
          } as CSSProperties}
        >
          <TastingTable config={booking} />
        </div>

        {/* ══════════════════════════════════════════════════
            FOOTER
        ══════════════════════════════════════════════════ */}
        <footer
          className="border-t px-6 py-12 sm:px-10"
          style={{ borderColor: "rgba(184,137,63,0.12)", background: "#1e0a0f" }}
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p
                className="text-xl font-light tracking-wide"
                style={{ fontFamily: "var(--font-display)", color: "#e8e0d2" }}
              >
                Viña Alieris
              </p>
              <p className="mt-1 text-sm" style={{ color: "rgba(232,224,210,0.42)" }}>
                Camino Los Boldos km 12 · Valle de Colchagua
              </p>
              <p
                className="mt-0.5 text-xs"
                style={{ color: "rgba(232,224,210,0.24)", fontFamily: "var(--font-body)" }}
              >
                Contenido ficticio · demo por STRIMO
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="text-xs uppercase tracking-[0.18em]"
                style={{ color: "rgba(184,137,63,0.55)", fontFamily: "var(--font-body)" }}
              >
                Gran Medalla de Oro · Berliner 2023
              </span>
              <Link
                href="/"
                className="text-xs uppercase tracking-[0.22em] transition hover:opacity-80"
                style={{ color: "rgba(232,224,210,0.42)" }}
              >
                ← STRIMO
              </Link>
            </div>
          </div>
        </footer>
      </SnapContainer>
    </div>
  );
}
