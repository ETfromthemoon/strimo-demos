"use client";

/**
 * TastingMenuScroll — mejoras de 21st.dev:
 * · Tubelight 3D flip: número del plato activo hace rotateX flip al cambiar (AnimatePresence)
 * · Título activo: crossfade vertical suave
 * · Progress dots: el dot activo crece y se ilumina (lamp glow simplificado)
 * · Línea dorada activa en cada item al intersectar
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import styles from "./brasa.module.css";

const img = (id: string, w = 700, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

interface Course {
  number: string;
  title: string;
  desc: string;
  imgId: string;
}

interface TastingMenuScrollProps {
  courses: Course[];
}

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Reduced-motion / static layout ─────────────────────────── */
function StaticMenu({ courses }: TastingMenuScrollProps) {
  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="mb-12">
        <p className="text-[0.65rem] uppercase tracking-[0.38em] text-[var(--accent)]">
          Menú degustación
        </p>
        <h2
          style={{ fontFamily: "var(--font-display), ui-serif", fontSize: "clamp(2rem,4vw,3.4rem)" }}
          className="mt-4"
        >
          El guion de la noche
        </h2>
      </div>
      <ol className="divide-y divide-white/10">
        {courses.map((c) => (
          <li key={c.number} className="py-7">
            <div className="grid gap-4 sm:grid-cols-[3.5rem_1fr_2fr] sm:items-baseline sm:gap-8">
              <span
                style={{ fontFamily: "var(--font-display), ui-serif", color: "var(--accent)" }}
                className="text-[0.85rem] tracking-[0.25em] opacity-70"
              >
                {c.number}
              </span>
              <h3 style={{ fontFamily: "var(--font-display), ui-serif" }} className="text-[1.25rem] font-medium">
                {c.title}
              </h3>
              <p className="text-[0.92rem] leading-relaxed opacity-60">{c.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Full scrollytelling layout ──────────────────────────────── */
export function TastingMenuScroll({ courses }: TastingMenuScrollProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const observers = itemRefs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveIdx(i);
          });
        },
        { threshold: 0, rootMargin: "-40% 0px -40% 0px" }
      );
      obs.observe(el);
      return obs;
    });

    return () => { observers.forEach((obs) => obs?.disconnect()); };
  }, [prefersReduced]);

  if (prefersReduced) return <StaticMenu courses={courses} />;

  const activeCourse = courses[activeIdx];

  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      {/* Section header */}
      <div className="mb-12">
        <p className="text-[0.65rem] uppercase tracking-[0.38em] text-[var(--accent)]">
          Menú degustación
        </p>
        <h2
          style={{ fontFamily: "var(--font-display), ui-serif", fontSize: "clamp(2rem,4vw,3.4rem)" }}
          className="mt-4 leading-tight"
        >
          El guion de la noche
        </h2>
      </div>

      {/* ── Desktop: list + sticky plate ── */}
      <div className="hidden lg:grid lg:gap-16 lg:grid-cols-[1fr_360px]">

        {/* Scrollable list */}
        <ol className="divide-y divide-white/10">
          {courses.map((c, i) => (
            <li
              key={c.number}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={[
                "grid gap-3 py-9 sm:grid-cols-[3.5rem_1fr] sm:gap-6 relative",
                styles.courseItem,
                i === activeIdx ? styles.courseItemActive : "",
              ].join(" ")}
            >
              {/* Active marker bar */}
              <div className="flex items-start gap-3 sm:contents">
                <span
                  aria-hidden="true"
                  className={[
                    styles.courseMarker,
                    i === activeIdx ? styles.courseMarkerActive : "",
                  ].join(" ")}
                />

                {/* Course number — no flip en lista, es estático por item */}
                <span
                  style={{ fontFamily: "var(--font-display), ui-serif", color: "var(--accent)" }}
                  className="text-[2.2rem] font-medium tracking-[0.08em] leading-none"
                >
                  {c.number}
                </span>
              </div>
              <div>
                <h3
                  style={{ fontFamily: "var(--font-display), ui-serif" }}
                  className="text-[1.35rem] font-medium leading-snug"
                >
                  {c.title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed opacity-55">{c.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Sticky plate image */}
        <div className={styles.stickyPlate}>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/5">
            {courses.map((c, i) => (
              <Image
                key={`${c.imgId}-${i}`}
                src={img(c.imgId, 720)}
                alt={c.title}
                fill
                sizes="360px"
                className={[
                  "object-cover",
                  styles.plateImg,
                  i === activeIdx ? styles.plateImgActive : "",
                ].join(" ")}
              />
            ))}
            {/* Velo degradado inferior */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(12,10,9,0.7) 0%, transparent 100%)" }}
            />

            {/* Número del tiempo — Tubelight 3D flip (AnimatePresence + rotateX) */}
            <div className="absolute bottom-5 left-5 z-10 overflow-hidden" style={{ perspective: "400px" }}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeCourse.number}
                  style={{
                    fontFamily: "var(--font-display), ui-serif",
                    color: "var(--accent)",
                    fontSize: "3.5rem",
                    lineHeight: 1,
                    display: "block",
                    transformStyle: "preserve-3d",
                  }}
                  className="font-medium tracking-[0.08em]"
                  initial={{ rotateX: -75, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={{ rotateX: 75, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE }}
                >
                  {activeCourse.number}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Título activo — crossfade vertical (Tubelight back-face pattern) */}
          <div className="mt-4 overflow-hidden" style={{ minHeight: "2.5rem" }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeCourse.title}
                style={{ fontFamily: "var(--font-display), ui-serif" }}
                className="text-lg font-medium leading-snug"
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                {activeCourse.title}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress dots — lamp glow simplificado: dot activo crece y brilla */}
          <div className="mt-3 flex items-center gap-2" aria-hidden="true">
            {courses.map((_, i) => (
              <motion.span
                key={i}
                className="block rounded-full"
                animate={{
                  width: i === activeIdx ? 20 : 6,
                  height: 6,
                  background:
                    i === activeIdx
                      ? "var(--accent, #f0cc6e)"
                      : "rgba(255,255,255,0.25)",
                  boxShadow:
                    i === activeIdx
                      ? "0 0 8px 2px rgba(240,204,110,0.4)"
                      : "none",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile / tablet: stacked cards ── */}
      <ol className="flex flex-col gap-0 lg:hidden divide-y divide-white/10">
        {courses.map((c, i) => (
          <li
            key={c.number}
            ref={(el) => { itemRefs.current[i] = el; }}
            className="py-8"
          >
            <div className="relative mb-5 aspect-video w-full overflow-hidden rounded-xl sm:aspect-[4/3]">
              <Image
                src={img(c.imgId, 800)}
                alt={c.title}
                fill
                sizes="(max-width: 640px) 100vw, 80vw"
                className="object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(12,10,9,0.65) 0%, transparent 100%)" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-display), ui-serif",
                  color: "var(--accent)",
                  fontSize: "2.5rem",
                  lineHeight: 1,
                }}
                className="absolute bottom-4 left-4 font-medium tracking-[0.08em]"
              >
                {c.number}
              </span>
            </div>
            <h3
              style={{ fontFamily: "var(--font-display), ui-serif" }}
              className="text-[1.25rem] font-medium leading-snug"
            >
              {c.title}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed opacity-60">{c.desc}</p>
          </li>
        ))}
      </ol>

      {/* Footer notes */}
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm opacity-55">
        <span>Menú vegetariano disponible con 48 h de anticipación</span>
        <span className="hidden sm:inline">·</span>
        <span>Maridaje de vinos chilenos +&nbsp;$62.000 p.p.</span>
      </div>
    </section>
  );
}
