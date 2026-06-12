"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

type Hito = {
  period: string;
  label: string;
  detail: string;
};

const hitos: Hito[] = [
  { period: "Mar – Abr", label: "Vendimia", detail: "Cosecha nocturna manual en cajones de 15 kg" },
  { period: "Abr – Jul", label: "Fermentación", detail: "Cubas abiertas de madera, maceración prolongada" },
  { period: "Jul – Año 2", label: "Crianza", detail: "Barricas de roble francés del Allier, 16–22 meses" },
  { period: "Año 3+", label: "Guarda", detail: "Reposo en botella. Lanzamiento selectivo al mercado" },
];

type Props = { isVertical?: boolean };

export function VintageTimeline({ isVertical = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div
      ref={ref}
      className={`${isVertical ? "flex flex-col gap-8 px-6 py-12 sm:px-10" : "flex h-full items-center px-0"}`}
    >
      {isVertical ? (
        /* Vertical fallback */
        <ol className="relative border-l border-current/20 pl-8 space-y-8" style={{ borderColor: "rgba(184,137,63,0.3)" }}>
          {hitos.map((h, i) => (
            <motion.li
              key={h.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="relative"
            >
              <span
                className="absolute -left-[2.3rem] top-1 size-3 rounded-full border-2"
                style={{ borderColor: "#b8893f", background: "#2a0f14" }}
              />
              <p
                className="text-[0.65rem] uppercase tracking-[0.25em] opacity-60"
                style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
              >
                {h.period}
              </p>
              <p
                className="font-display mt-0.5 text-xl"
                style={{ fontFamily: "var(--font-display)", color: "#e8e0d2" }}
              >
                {h.label}
              </p>
              <p className="mt-1 text-sm opacity-60" style={{ color: "#e8e0d2" }}>
                {h.detail}
              </p>
            </motion.li>
          ))}
        </ol>
      ) : (
        /* Horizontal — stretch across the panel */
        <div className="w-full">
          {/* Timeline line */}
          <div className="relative mb-10">
            <div
              className="absolute top-2.5 left-0 h-px w-full"
              style={{ background: "rgba(184,137,63,0.25)" }}
              aria-hidden
            />
            <motion.div
              className="absolute top-2.5 left-0 h-px"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              style={{
                width: "100%",
                background: "#b8893f",
                transformOrigin: "left",
              }}
              aria-hidden
            />
          </div>

          <ol className="grid" style={{ gridTemplateColumns: `repeat(${hitos.length}, 1fr)` }}>
            {hitos.map((h, i) => (
              <motion.li
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.12 }}
                className="relative pr-6"
              >
                {/* Dot */}
                <span
                  className="absolute -top-[2.05rem] size-2.5 rounded-full border-2"
                  style={{ borderColor: "#b8893f", background: "#2a0f14" }}
                  aria-hidden
                />
                <p
                  className="text-[0.6rem] uppercase tracking-[0.22em]"
                  style={{ color: "#b8893f", fontFamily: "var(--font-body)", opacity: 0.85 }}
                >
                  {h.period}
                </p>
                <p
                  className="font-display mt-1 text-xl leading-tight"
                  style={{ fontFamily: "var(--font-display)", color: "#e8e0d2" }}
                >
                  {h.label}
                </p>
                <p
                  className="mt-1 text-sm leading-relaxed"
                  style={{ color: "#e8e0d2", opacity: 0.78 }}
                >
                  {h.detail}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
