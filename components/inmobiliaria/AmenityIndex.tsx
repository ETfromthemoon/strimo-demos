"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { DrawLine } from "./DrawLine";
import styles from "./mirador.module.css";

const AMENITIES = [
  { num: "01", label: "Piscina temperada" },
  { num: "02", label: "Gimnasio equipado" },
  { num: "03", label: "2 estacionamientos por unidad" },
  { num: "04", label: "Jardines privados con riego automático" },
  { num: "05", label: "Seguridad 24/7 con control de acceso" },
  { num: "06", label: "Vistas cordillera garantizadas" },
  { num: "07", label: "Conserjería de primer nivel" },
  { num: "08", label: "Bodega por unidad" },
];

export function AmenityIndex() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="amenities"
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
      <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-4">
            03 · Amenities
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display), ui-sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.04,
            }}
          >
            Estilo de vida integrado
            <br />al proyecto.
          </h2>
          <DrawLine
            className="h-px w-full mt-8"
            style={{ background: "rgba(26,25,22,0.1)" }}
            delay={0.3}
          />
        </motion.div>

        {/* Lista indexada Swiss */}
        <div>
          {AMENITIES.map((a, i) => (
            <motion.div
              key={a.num}
              initial={{ opacity: 0, x: 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={styles.amenityLine}
            >
              <span
                className="shrink-0 text-[0.58rem]"
                style={{ color: "var(--accent)", opacity: 0.7, letterSpacing: "0.08em" }}
              >
                {a.num}
              </span>
              <span className="text-sm leading-snug opacity-75">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
