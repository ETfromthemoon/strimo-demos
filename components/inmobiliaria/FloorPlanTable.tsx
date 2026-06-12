"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { DrawLine } from "./DrawLine";
import styles from "./mirador.module.css";

const img = (id: string, w = 600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

interface Tipologia {
  slug: string;
  nombre: string;
  dorms: string;
  m2: string;
  orientacion: string;
  precio: string;
  desc: string;
  imgId: string;
}

const TIPOLOGIAS: Tipologia[] = [
  {
    slug: "2d",
    nombre: "2D / 2B",
    dorms: "2 · 2",
    m2: "78 m²",
    orientacion: "Oriente / Poniente",
    precio: "desde UF 6.900",
    desc: "Espacios de doble altura, cocina integrada y logia con vista cordillerana. Ventanales de suelo a cielo en living-comedor.",
    imgId: "photo-1600585154340-be6161a56a0c",
  },
  {
    slug: "3d",
    nombre: "3D / 3B",
    dorms: "3 · 3",
    m2: "112 m²",
    orientacion: "Poniente",
    precio: "desde UF 9.800",
    desc: "Dormitorio principal con walk-in closet, baño en mármol y terraza perimetral. Vistas directas a la cordillera.",
    imgId: "photo-1600607687939-ce8a6c25118c",
  },
  {
    slug: "ph",
    nombre: "Penthouse",
    dorms: "3 · 3",
    m2: "180 m²",
    orientacion: "360°",
    precio: "desde UF 18.500",
    desc: "Doble piso, rooftop privado de 60 m² y panorámica 360° a la cordillera. Acabados de autor y domótica integrada.",
    imgId: "photo-1512917774080-9991f1c4c750",
  },
];

const COLS = ["Tipología", "Dom · Baños", "Superficie", "Orientación", "Precio UF"];

export function FloorPlanTable({ onAgendarClick }: { onAgendarClick: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  function toggle(slug: string) {
    setExpanded((prev) => (prev === slug ? null : slug));
  }

  return (
    <section id="tipologias" ref={ref}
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
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-4">
          02 · Tipologías
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display), ui-sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem,4vw,3.2rem)",
            letterSpacing: "-0.02em",
          }}
          className="mb-10"
        >
          Ficha técnica de unidades
        </h2>
      </motion.div>

      {/* Tabla */}
      <div style={{ border: "1px solid rgba(26,25,22,0.14)" }}>
        {/* Cabecera */}
        <div
          className="hidden sm:grid text-[0.58rem] uppercase tracking-[0.25em] opacity-35 px-6 py-3"
          style={{
            gridTemplateColumns: "1.2fr 0.8fr 0.7fr 1fr 1fr 0.4fr",
            borderBottom: "1px solid rgba(26,25,22,0.14)",
          }}
        >
          {COLS.map((col) => (
            <span key={col}>{col}</span>
          ))}
          <span />
        </div>

        {/* Filas */}
        {TIPOLOGIAS.map((t, i) => (
          <div key={t.slug} className={styles.floorPlanRow}>
            <DrawLine
              className="h-px mx-0"
              style={{ background: "rgba(26,25,22,0.07)" }}
              delay={i * 0.1}
            />
            {/* Fila principal */}
            <button
              type="button"
              onClick={() => toggle(t.slug)}
              className="w-full text-left px-6 py-5"
              aria-expanded={expanded === t.slug}
              aria-controls={`floor-${t.slug}`}
            >
              <div
                className="grid items-center gap-3 sm:gap-0"
                style={{ gridTemplateColumns: "1fr auto sm:1.2fr sm:0.8fr sm:0.7fr sm:1fr sm:1fr sm:0.4fr" }}
              >
                {/* Mobile */}
                <div className="sm:hidden">
                  <p
                    style={{
                      fontFamily: "var(--font-display), ui-sans-serif",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t.nombre}
                  </p>
                  <p className="text-[0.7rem] opacity-50 mt-1">
                    {t.m2} · {t.precio}
                  </p>
                </div>
                <span
                  className="hidden sm:block"
                  style={{
                    fontFamily: "var(--font-display), ui-sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t.nombre}
                </span>
                <span className="hidden sm:block text-sm opacity-60">{t.dorms}</span>
                <span className="hidden sm:block text-sm opacity-60">{t.m2}</span>
                <span className="hidden sm:block text-sm opacity-60">{t.orientacion}</span>
                <span
                  className="hidden sm:block text-sm"
                  style={{ color: "var(--accent)" }}
                >
                  {t.precio}
                </span>
                {/* Expand icon */}
                <span
                  className="text-[0.65rem] uppercase tracking-[0.2em] opacity-40"
                  style={{ color: expanded === t.slug ? "var(--accent)" : "inherit" }}
                >
                  {expanded === t.slug ? "−" : "+"}
                </span>
              </div>
            </button>

            {/* Panel expandible */}
            <div
              id={`floor-${t.slug}`}
              className={[styles.floorPlanExpand, expanded === t.slug ? styles.floorPlanExpandOpen : ""].join(" ")}
            >
              <div
                className="grid gap-6 px-6 pb-8 sm:grid-cols-[1fr_280px]"
                style={{ borderTop: "1px solid rgba(26,25,22,0.08)" }}
              >
                <div className="pt-6">
                  <p className="text-[0.62rem] uppercase tracking-[0.24em] opacity-40 mb-3">
                    Descripción
                  </p>
                  <p className="text-pretty leading-relaxed opacity-70" style={{ fontSize: "0.9rem", maxWidth: "52ch" }}>
                    {t.desc}
                  </p>
                  <button
                    type="button"
                    onClick={onAgendarClick}
                    className="mt-6 text-[0.65rem] uppercase tracking-[0.22em] transition hover:opacity-70"
                    style={{ color: "var(--accent)" }}
                  >
                    Agendar visita para esta tipología →
                  </button>
                </div>
                {/* Imagen */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm pt-6 sm:pt-6">
                  <Image
                    src={img(t.imgId)}
                    alt={`Tipología ${t.nombre} – Mirador`}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[0.6rem] opacity-35 leading-relaxed">
        Todos los valores en Unidades de Fomento a la fecha de publicación · Superficie útil construida según plano de arquitectura · Sujeto a disponibilidad
      </p>
    </section>
  );
}
