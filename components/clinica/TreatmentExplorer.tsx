"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { clp } from "@/lib/utils";
import styles from "./lume.module.css";

const img = (id: string, w = 900, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

type Treatment = {
  id: string;
  name: string;
  price: number;
  imgId: string;
  desc: string;
  includes: string[];
  recovery: string;
  tag?: string;
};

const treatments: Treatment[] = [
  {
    id: "botox",
    name: "Toxina Botulínica",
    price: 120000,
    imgId: "photo-1570172619644-dfd03ed5d881",
    desc: "Suavizado de líneas de expresión con resultados naturales y duraderos. Sin tiempo de recuperación.",
    includes: ["Evaluación médica previa", "Aplicación por médico titulado", "Control a los 15 días"],
    recovery: "Sin tiempo de recuperación",
    tag: "Más solicitado",
  },
  {
    id: "relleno",
    name: "Ácido Hialurónico",
    price: 220000,
    imgId: "photo-1598440947619-2c35fc9aa908",
    desc: "Restitución de volumen y relleno de surcos para un rostro descansado y armónico.",
    includes: ["Diagnóstico facial personalizado", "Aplicación con técnica avanzada", "Seguimiento post-procedimiento"],
    recovery: "Leve edema 24–48 h",
  },
  {
    id: "skin",
    name: "Skinbooster",
    price: 180000,
    imgId: "photo-1512290923902-8a9f81dc236c",
    desc: "Hidratación profunda e iluminación desde adentro. La piel más jugosa y radiante en 3 sesiones.",
    includes: ["Protocolo de 3 sesiones", "Producto europeo certificado", "Plan de mantención personalizado"],
    recovery: "Mínimas molestias, 24 h",
  },
  {
    id: "laser",
    name: "Láser Facial",
    price: 95000,
    imgId: "photo-1571019613454-1cb2f99b2d8b",
    desc: "Unificación de tono, reducción de manchas y estimulación de colágeno con tecnología de punta.",
    includes: ["Análisis de piel digital", "Tecnología láser de última generación", "Protector solar clínico incluido"],
    recovery: "Enrojecimiento leve 2–3 días",
    tag: "Nuevo",
  },
];

type Props = {
  onAgenda: (treatmentId?: string) => void;
};

/* ── Desktop sticky-scroll rows ─────────────────────────────────────────── */
function TreatmentRow({
  treatment,
  isActive,
  onActivate,
  onAgenda,
}: {
  treatment: Treatment;
  isActive: boolean;
  onActivate: () => void;
  onAgenda: (id: string) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Intersection observer drives active state
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.45) {
          onActivate();
        }
      },
      { threshold: 0.45, rootMargin: "-15% 0px -15% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onActivate]);

  return (
    <div
      ref={rowRef}
      className="min-h-[60vh] flex items-center py-16 pl-8 pr-4 relative"
      style={{
        borderLeft: "2px solid rgba(201,138,134,0.15)",
        background: isActive ? "rgba(201,138,134,0.03)" : "transparent",
        transition: "background 0.4s ease",
      }}
    >
      {/* Active left bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[2px] origin-top"
        style={{ background: "#c98a86" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: isActive ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Lamp glow TOP — Tubelight pattern adaptado: barra horizontal que brilla */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "#c98a86", transformOrigin: "left" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Lamp glow aura */}
      <motion.div
        className="absolute inset-x-0 top-0 h-8 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(201,138,134,0.12), transparent)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      />

      <motion.div
        animate={{ opacity: isActive ? 1 : 0.38, x: isActive ? 0 : -8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        {/* Name + tag */}
        <div className="flex items-baseline gap-4 mb-3">
          <h3
            className="font-display leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)",
              color: "#3a2b33",
              fontWeight: 400,
            }}
          >
            {treatment.name}
          </h3>
          {treatment.tag && (
            <span
              className="rounded-full px-3 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-white"
              style={{ background: "#c98a86" }}
            >
              {treatment.tag}
            </span>
          )}
        </div>

        {/* Price */}
        <p
          className="font-display mb-4"
          style={{ fontFamily: "var(--font-display)", color: "#c98a86", fontSize: "1.4rem", fontWeight: 400 }}
        >
          desde {clp(treatment.price)}
        </p>

        {/* Desc */}
        <p className="text-sm leading-relaxed opacity-65 mb-5 max-w-xs" style={{ color: "#3a2b33" }}>
          {treatment.desc}
        </p>

        {/* Includes */}
        <ul className="space-y-1.5 mb-6">
          {treatment.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "#3a2b33" }}>
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full"
                style={{ background: "#c98a86" }}
                aria-hidden
              />
              <span className="opacity-65">{item}</span>
            </li>
          ))}
        </ul>

        {/* Recovery chip */}
        <div
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs mb-7"
          style={{ borderColor: "rgba(201,138,134,0.25)", color: "#3a2b33" }}
        >
          <span className="opacity-45 uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-body)", fontSize: "0.6rem" }}>
            Recuperación
          </span>
          <span className="opacity-70">{treatment.recovery}</span>
        </div>

        {/* CTA */}
        <div>
          <button
            type="button"
            onClick={() => onAgenda(treatment.id)}
            className="rounded-full px-7 py-3 text-sm font-medium tracking-wide text-white transition hover:opacity-85 active:scale-[0.98]"
            style={{ background: "#c98a86" }}
          >
            Agendar {treatment.name}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Mobile swipe card ───────────────────────────────────────────────────── */
function MobileCard({
  treatment,
  onAgenda,
}: {
  treatment: Treatment;
  onAgenda: (id: string) => void;
}) {
  return (
    <article
      className={styles.swipeCard}
      aria-label={treatment.name}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid rgba(58,43,51,0.08)", background: "#fff" }}
      >
        {/* Image */}
        <div className="relative aspect-[3/2] overflow-hidden">
          <Image
            src={img(treatment.imgId, 600)}
            alt={treatment.name}
            fill
            sizes="88vw"
            className="object-cover"
          />
          {treatment.tag && (
            <span
              className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.15em] text-white"
              style={{ background: "#c98a86" }}
            >
              {treatment.tag}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="px-5 py-5">
          <h3
            className="font-display text-xl leading-tight mb-1"
            style={{ fontFamily: "var(--font-display)", color: "#3a2b33", fontWeight: 400 }}
          >
            {treatment.name}
          </h3>
          <p
            className="font-display text-base mb-3"
            style={{ fontFamily: "var(--font-display)", color: "#c98a86", fontWeight: 400 }}
          >
            desde {clp(treatment.price)}
          </p>
          <p className="text-sm leading-relaxed opacity-60 mb-4" style={{ color: "#3a2b33" }}>
            {treatment.desc}
          </p>
          <div
            className="text-xs opacity-45 mb-5"
            style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
          >
            Recuperación: {treatment.recovery}
          </div>
          <button
            type="button"
            onClick={() => onAgenda(treatment.id)}
            className="w-full rounded-full py-3 text-sm font-medium tracking-wide text-white transition hover:opacity-85 active:scale-[0.98]"
            style={{ background: "#c98a86" }}
          >
            Agendar
          </button>
        </div>
      </div>
    </article>
  );
}

/* ── Main component ──────────────────────────────────────────────────────── */
export function TreatmentExplorer({ onAgenda }: Props) {
  const [activeId, setActiveId] = useState<string>(treatments[0].id);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-10% 0px" });

  const activeT = treatments.find((t) => t.id === activeId) ?? treatments[0];

  const handleActivate = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  return (
    <section
      id="tratamientos"
      aria-label="Tratamientos"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Header */}
      <div ref={headerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <p
            className="mb-3 text-xs uppercase tracking-[0.3em] opacity-55"
            style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
          >
            Tratamientos
          </p>
          <h2
            className="font-display leading-[0.95] text-balance"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              color: "#3a2b33",
              fontWeight: 400,
            }}
          >
            Lo que hacemos{" "}
            <em style={{ fontStyle: "italic", fontWeight: 400 }}>por ti.</em>
          </h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mb-16 max-w-md text-sm leading-relaxed opacity-55"
          style={{ color: "#3a2b33" }}
        >
          Scroll para explorar. Cada procedimiento, explicado con honestidad.
        </motion.p>
      </div>

      {/* ── DESKTOP: sticky-scroll ──────────────────────────────────────── */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16">
        {/* Left: scrollable treatment list */}
        <div className="space-y-0">
          {treatments.map((t) => (
            <TreatmentRow
              key={t.id}
              treatment={t}
              isActive={t.id === activeId}
              onActivate={() => handleActivate(t.id)}
              onAgenda={onAgenda}
            />
          ))}
        </div>

        {/* Right: sticky image panel */}
        <div className={styles.stickyPanel}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeT.id}
              initial={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <div className={styles.treatImgWrap}>
                <Image
                  src={img(activeT.imgId, 900)}
                  alt={activeT.name}
                  fill
                  sizes="45vw"
                  className="object-cover"
                  priority={activeT.id === treatments[0].id}
                />
                {/* Subtle gradient overlay at bottom for contrast */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(58,43,51,0.35), transparent)",
                  }}
                />
                {/* Treatment name on image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p
                    className="font-display text-2xl leading-tight text-white"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 400, textShadow: "0 2px 12px rgba(0,0,0,0.18)" }}
                  >
                    {activeT.name}
                  </p>
                  <p className="text-sm text-white/70 mt-1">desde {clp(activeT.price)}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── MOBILE: swipe gallery ────────────────────────────────────────── */}
      <div className="lg:hidden">
        <div
          className={styles.swipeGallery}
          role="list"
          aria-label="Tratamientos — desliza para ver más"
        >
          {treatments.map((t) => (
            <MobileCard key={t.id} treatment={t} onAgenda={onAgenda} />
          ))}
        </div>
        {/* Swipe hint */}
        <p
          className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.2em] opacity-35"
          style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
        >
          Desliza →
        </p>
      </div>
    </section>
  );
}
