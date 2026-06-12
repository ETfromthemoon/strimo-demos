"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import styles from "./mirador.module.css";

const HITOS = [
  { date: "Mar 2022", label: "Inicio de obras", done: true },
  { date: "Sep 2023", label: "Hormigón armado — piso 6", done: true },
  { date: "Mar 2024", label: "Estructura completa", done: true },
  { date: "Sep 2024", label: "Tabiquería y terminaciones", done: false },
  { date: "Mar 2025", label: "Instalaciones y revestimientos", done: false },
  { date: "Q3 2026", label: "Entrega de llaves", done: false },
];

const PROGRESS = 0.65;

export function ConstructionTimeline() {
  const ref = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="avance"
      ref={ref}
      className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32"
      style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
    >
        {/* Decoración scroll — línea vertical latón + dot grid */}
        <motion.div
          className="pointer-events-none absolute left-6 top-0 w-px origin-top hidden lg:block"
          style={{ background: "var(--accent, #9a7339)", height: 40 }}
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-6 top-8 hidden lg:grid gap-1.5 sm:right-8"
          style={{ gridTemplateColumns: "repeat(3, 4px)" }}
          aria-hidden
        >
          {Array.from({ length: 9 }).map((_, j) => (
            <motion.span
              key={j}
              className="block h-1 w-1 rounded-full"
              style={{ background: "rgba(0,0,0,0.15)" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: j * 0.045 + 0.25, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-4">
          05 · Avance de obra
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display), ui-sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Estado actual del proyecto
        </h2>
      </motion.div>

      {/* Barra de progreso */}
      <div className="mb-12">
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-[0.62rem] uppercase tracking-[0.22em] opacity-45">
            Avance global
          </span>
          <span
            style={{
              fontFamily: "var(--font-display), ui-sans-serif",
              fontWeight: 700,
              fontSize: "1.8rem",
              color: "var(--accent)",
              letterSpacing: "-0.01em",
            }}
          >
            65%
          </span>
        </div>
        <div
          className="relative h-1.5 overflow-hidden"
          style={{ background: "rgba(0,0,0,0.08)" }}
        >
          <div
            ref={barRef}
            className={[styles.progressBar, inView || prefersReduced ? styles.progressBarVisible : ""].join(" ")}
            style={{
              position: "absolute",
              inset: 0,
              right: `${(1 - PROGRESS) * 100}%`,
              background: "var(--accent)",
              transformOrigin: "left center",
            }}
          />
        </div>
      </div>

      {/* Timeline de hitos */}
      <div className="relative">
        {/* Línea vertical */}
        <div
          className="absolute left-[5.5rem] top-0 bottom-0 w-px hidden sm:block"
          style={{ background: "rgba(0,0,0,0.08)" }}
          aria-hidden="true"
        />

        <div className="space-y-0">
          {HITOS.map((h, i) => (
            <motion.div
              key={h.date}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="grid gap-4 py-5 sm:grid-cols-[5.5rem_1fr]"
              style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}
            >
              <span
                className="text-[0.6rem] pt-0.5 sm:text-right"
                style={{
                  fontFamily: "monospace",
                  letterSpacing: "0.04em",
                  color: h.done ? "var(--accent)" : "rgba(0,0,0,0.3)",
                }}
              >
                {h.date}
              </span>
              <div className="flex items-center gap-4 sm:pl-8">
                {/* Dot */}
                <div
                  className="shrink-0 size-2 rounded-full hidden sm:block"
                  style={{
                    background: h.done ? "var(--accent)" : "rgba(0,0,0,0.15)",
                    boxShadow: h.done ? "0 0 8px rgba(154,115,57,0.4)" : "none",
                  }}
                  aria-hidden="true"
                />
                <span
                  className="text-sm leading-snug"
                  style={{ opacity: h.done ? 0.85 : 0.4 }}
                >
                  {h.label}
                </span>
                {!h.done && (
                  <span className="text-[0.58rem] uppercase tracking-[0.18em] opacity-30">
                    Pendiente
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
