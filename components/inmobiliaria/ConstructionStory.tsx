"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./inmobiliaria.module.css";

const img = (id: string, w = 1800, q = 78) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

type Beat = {
  id: string;
  year: string;
  phase: string;
  title: string;
  caption: string;
  avance: number;
};

const BEATS: Beat[] = [
  {
    id: "photo-1503387762-592deb58ef4e",
    year: "2023",
    phase: "Fundación",
    title: "Donde todo comienza",
    caption:
      "En marzo movimos la primera tierra en Lo Barnechea. Doce pisos de hormigón a la vista empezaban como una línea en un plano.",
    avance: 5,
  },
  {
    id: "photo-1504307651254-35680f356dfd",
    year: "2024",
    phase: "Construcción",
    title: "La obra toma forma",
    caption:
      "La cuadrilla levantó la estructura piso a piso, mirando siempre a la cordillera. Lo que era cálculo, se volvía volumen.",
    avance: 38,
  },
  {
    id: "photo-1621905251189-08b45d6a269e",
    year: "2024",
    phase: "El oficio",
    title: "Detalle a detalle",
    caption:
      "Cada terminación, instalada a mano. El porcelanato, la madera, lo que no se ve pero se siente al vivir.",
    avance: 62,
  },
  {
    id: "photo-1487958449943-2429e8be8625",
    year: "2024",
    phase: "Fachada",
    title: "La piel del edificio",
    caption:
      "Vidrio de alto rendimiento y aluminio anodizado vistieron Mirador. El edificio, por fin, tenía rostro.",
    avance: 84,
  },
  {
    id: "photo-1600585154340-be6161a56a0c",
    year: "2025",
    phase: "Entrega",
    title: "Las llaves en tus manos",
    caption:
      "Entregamos. Lo que era un render ahora es un lugar real, con vista al poniente y silencio de cordillera.",
    avance: 100,
  },
  {
    id: "photo-1609220136736-443140cffec6",
    year: "2025",
    phase: "Hogar",
    title: "Familias que llegan a casa",
    caption:
      "Hoy Mirador es de las familias que lo habitan. Esa es la obra que de verdad importa.",
    avance: 100,
  },
];

const N = BEATS.length;

function BeatText({ beat, active }: { beat: Beat; active: boolean }) {
  return (
    <motion.div
      animate={active ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 28, filter: "blur(6px)" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-[14vh] sm:px-10"
    >
      {/* Glass panel cinematográfico — refracción sobre la imagen de obra */}
      <div
        className={`${styles.glassPanel} ${styles.glassSheen} relative max-w-3xl p-6 sm:p-8`}
        style={{ borderTop: "1.5px solid rgba(202,162,74,0.45)" }}
      >
        <p
          className="mb-4 flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.32em]"
          style={{ color: "#caa24a", fontFamily: "var(--font-body)" }}
        >
          <span>{beat.year}</span>
          <span className="h-px w-10" style={{ background: "#caa24a" }} />
          <span>{beat.phase}</span>
        </p>
        <h3
          className="leading-[0.98] text-balance"
          style={{
            fontFamily: "var(--font-display), ui-sans-serif",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            fontSize: "clamp(2.2rem, 5.5vw, 5rem)",
            color: "#ffffff",
          }}
        >
          {beat.title}
        </h3>
        <p
          className="mt-5 max-w-lg text-pretty text-sm leading-relaxed sm:text-base"
          style={{ color: "rgba(255,255,255,0.78)" }}
        >
          {beat.caption}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Versión apilada (móvil + reduced-motion) ───────────────────────────── */
function StackedStory({ className = "" }: { className?: string }) {
  return (
    <div className={className} style={{ background: "#080706" }}>
      {BEATS.map((beat, i) => (
        <section
          key={beat.id}
          className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden"
        >
          <Image
            src={img(beat.id, 1200)}
            alt={`${beat.phase} — ${beat.title}`}
            fill
            sizes="100vw"
            className="object-cover"
            priority={i === 0}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.32) 45%, rgba(0,0,0,0.42) 100%)",
            }}
          />
          <BeatText beat={beat} active />
        </section>
      ))}
    </div>
  );
}

/* ── Versión desktop: scroll-snap slide por slide ───────────────────────── */
function SnapStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { root, threshold: [0.55, 0.75] },
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative hidden h-[100svh] lg:block">
      <div
        ref={containerRef}
        className="no-scrollbar h-[100svh] overflow-y-scroll"
        style={{ scrollSnapType: "y mandatory", background: "#080706" }}
      >
        {BEATS.map((beat, i) => (
        <section
          key={beat.id}
          data-idx={i}
          ref={(el) => {
            sectionRefs.current[i] = el;
          }}
          className="relative flex h-[100svh] flex-col justify-end overflow-hidden"
          style={{ scrollSnapAlign: "start" }}
          aria-label={`${beat.phase} — ${beat.title}`}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ scale: active === i ? 1.12 : 1.02 }}
            transition={{ duration: 6, ease: "linear" }}
          >
            <Image
              src={img(beat.id)}
              alt={`${beat.phase} — ${beat.title}`}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(8,7,6,0.88) 0%, rgba(8,7,6,0.38) 40%, rgba(8,7,6,0.18) 70%, rgba(8,7,6,0.45) 100%)",
            }}
          />

          {/* Drops latón — acento cinematográfico lado derecho */}
          <div
            className="pointer-events-none absolute right-24 top-[28%] z-10 hidden flex-col gap-8 xl:flex"
            aria-hidden
          >
            {[0, 1, 2, 3].map((j) => (
              <span
                key={j}
                className={`${styles.drop} ${styles.dropFall}`}
                style={{
                  width: 5,
                  height: 5,
                  animationDelay: `${j * 0.85}s`,
                  opacity: active === i ? 1 : 0.25,
                  transition: "opacity 0.5s ease",
                }}
              />
            ))}
          </div>

          <BeatText beat={beat} active={active === i} />
        </section>
      ))}
      </div>

      {/* HUD persistente sobre el viewport del story (fuera del contenedor scrolleable) */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {/* Marca */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-10 py-8">
          <span
            className="text-sm tracking-[0.4em]"
            style={{ color: "#ffffff", fontFamily: "var(--font-display), ui-sans-serif", fontWeight: 800 }}
          >
            MIRADOR
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.3em]" style={{ color: "rgba(255,255,255,0.55)" }}>
            La historia de un hogar
          </span>
        </div>

        {/* Índice de capítulos */}
        <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
          {BEATS.map((beat, i) => (
            <div key={beat.id} className="flex items-center justify-end gap-3">
              <span
                className="text-[0.62rem] uppercase tracking-[0.2em] transition-colors duration-300"
                style={{ color: i === active ? "#caa24a" : "rgba(255,255,255,0.4)" }}
              >
                {beat.phase}
              </span>
              <span
                className="block h-px transition-all duration-300"
                style={{
                  width: i === active ? "2.4rem" : "1rem",
                  background: i === active ? "#caa24a" : "rgba(242,239,231,0.3)",
                  boxShadow: i === active ? "0 0 8px 1px rgba(202,162,74,0.65)" : "none",
                }}
              />
            </div>
          ))}
        </div>

        {/* Avance de obra */}
        <div className="absolute inset-x-0 bottom-0 px-10 pb-7">
          <div className="mx-auto flex max-w-6xl items-end justify-between">
            <span className="text-[0.62rem] uppercase tracking-[0.3em]" style={{ color: "rgba(255,255,255,0.55)" }}>
              Avance de obra
            </span>
            <span
              className="tabular-nums"
              style={{ color: "#caa24a", fontFamily: "var(--font-display), ui-sans-serif", fontWeight: 800, fontSize: "1.1rem" }}
            >
              {BEATS[active].avance}%
            </span>
          </div>
          <div className="mx-auto mt-3 h-px max-w-6xl" style={{ background: "rgba(242,239,231,0.18)" }}>
            <motion.div
              className="h-px"
              animate={{ width: `${BEATS[active].avance}%` }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ background: "#caa24a" }}
            />
          </div>
        </div>

        {/* Cue de scroll — solo primer slide */}
        <motion.div
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.3em]"
          style={{ color: "rgba(255,255,255,0.5)" }}
          animate={{ opacity: active === 0 ? [0, 1, 0] : 0 }}
          transition={{ duration: 2.4, repeat: active === 0 ? Infinity : 0, repeatDelay: 0.4 }}
        >
          Scroll ↓
        </motion.div>
      </div>
    </div>
  );
}

export function ConstructionStory() {
  const reduced = useReducedMotion();

  return (
    <section id="obra" aria-label="La historia de la obra">
      {reduced ? (
        <StackedStory />
      ) : (
        <>
          <StackedStory className="lg:hidden" />
          <SnapStory />
        </>
      )}
    </section>
  );
}
