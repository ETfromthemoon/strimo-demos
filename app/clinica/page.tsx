"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useState, useRef, useCallback } from "react";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { clp } from "@/lib/utils";
import type { BookingConfig } from "@/components/booking/types";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import { BorderBeam } from "@/components/magicui/border-beam";

import { ReadingProgress } from "@/components/clinica/ReadingProgress";
import { SafetyCard } from "@/components/clinica/SafetyCard";
import { TrustStrip } from "@/components/clinica/TrustStrip";
import { TreatmentExplorer } from "@/components/clinica/TreatmentExplorer";
import { DoctorDossier } from "@/components/clinica/DoctorDossier";
import { ReassureGrid } from "@/components/clinica/ReassureGrid";
import { AgendaModal } from "@/components/clinica/AgendaModal";
import { CursorGlow } from "@/components/clinica/CursorGlow";
import styles from "@/components/clinica/lume.module.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
});
const body = Outfit({ subsets: ["latin"], variable: "--font-body" });

const theme = {
  "--bg": "#f7f4f1",
  "--fg": "#3a2b33",
  "--accent": "#c98a86",
} as CSSProperties;

const img = (id: string, w = 1200, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const booking: BookingConfig = {
  dateMode: "single",
  dateLabel: "Día de la cita",
  controls: [
    {
      id: "tratamiento",
      kind: "select",
      label: "Tratamiento",
      options: [
        { value: "botox", label: "Toxina Botulínica", hint: `desde ${clp(120000)}` },
        { value: "relleno", label: "Ácido Hialurónico", hint: `desde ${clp(220000)}` },
        { value: "skin", label: "Skinbooster", hint: `desde ${clp(180000)}` },
        { value: "laser", label: "Láser facial", hint: `desde ${clp(95000)}` },
      ],
    },
    {
      id: "profesional",
      kind: "select",
      label: "Profesional",
      options: [
        { value: "dra-rojas", label: "Dra. Camila Rojas" },
        { value: "dr-soto", label: "Dr. Andrés Soto" },
        { value: "cualquiera", label: "Primer disponible" },
      ],
    },
    {
      id: "horario",
      kind: "timeslot",
      label: "Horario",
      slots: ["09:30", "10:30", "11:30", "12:30", "15:00", "16:00", "17:00", "18:00"],
    },
  ],
  submitLabel: "Agendar cita",
  confirmationNoun: "Cita",
  codePrefix: "LM",
  confirmationNote:
    "Recibirás la confirmación y la preparación previa por correo. Reagenda hasta 24 h antes.",
};

/* ── useSpotlight — cursor-following radial glow ────────────────────────── */
function useSpotlight() {
  // Raw position as 0–100 percent numbers
  const mxRaw = useMotionValue(50);
  const myRaw = useMotionValue(50);
  // Spring-smoothed numeric values
  const mxSpring = useSpring(mxRaw, { stiffness: 90, damping: 22, mass: 0.5 });
  const mySpring = useSpring(myRaw, { stiffness: 90, damping: 22, mass: 0.5 });
  // Transform numbers → percent strings for use in CSS
  const mxPct = useTransform(mxSpring, (v) => `${v}%`);
  const myPct = useTransform(mySpring, (v) => `${v}%`);

  return { mxRaw, myRaw, mxPct, myPct };
}

/* ── Cursor Spotlight overlay ───────────────────────────────────────────── */
function SpotlightOverlay({
  mxPct,
  myPct,
}: {
  mxPct: MotionValue<string>;
  myPct: MotionValue<string>;
}) {
  return (
    <motion.div
      className={styles.spotlight}
      style={
        {
          "--mx": mxPct,
          "--my": myPct,
        } as CSSProperties
      }
      aria-hidden
    />
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
function ClinicaHero({ onAgenda }: { onAgenda: () => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true });
  const { mxRaw, myRaw, mxPct, myPct } = useSpotlight();

  // Parallax: image moves slightly as page scrolls
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  // Spotlight mouse tracking — numeric percent values
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mxRaw.set(((e.clientX - rect.left) / rect.width) * 100);
      myRaw.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [mxRaw, myRaw]
  );

  return (
    <header
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20"
      style={{ background: "#f7f4f1" }}
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight glow */}
      <SpotlightOverlay mxPct={mxPct} myPct={myPct} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-6 pb-16 sm:px-10 sm:pb-24 lg:grid-cols-[1fr_480px] lg:gap-16">
        {/* Left: text with staggered blur-to-focus */}
        <div ref={textRef} className="order-2 lg:order-1">
          {/* Location kicker */}
          <motion.p
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={textInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="mb-5 text-[0.65rem] uppercase tracking-[0.38em] opacity-45"
            style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
          >
            Vitacura · Santiago
          </motion.p>

          {/* H1 — two lines for editorial break */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
              animate={textInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="font-display leading-[0.92] text-balance"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.8rem, 7vw, 6rem)",
                color: "#3a2b33",
                fontWeight: 400,
              }}
            >
              Claridad que{" "}
              <em style={{ fontStyle: "italic", fontWeight: 400, color: "#c98a86" }}>
                tranquiliza.
              </em>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={textInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="mt-7 max-w-md text-base leading-relaxed opacity-60"
            style={{ color: "#3a2b33" }}
          >
            Rigor médico y estética que respeta tu identidad. Resultados naturales, seguros
            y duraderos, siempre con profesionales titulados.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.46 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onAgenda}
              className="rounded-full px-8 py-4 text-sm font-medium tracking-wide text-white transition hover:opacity-85 active:scale-[0.98]"
              style={{ background: "#c98a86" }}
            >
              Agendar evaluación
            </button>
            <a
              href="#tratamientos"
              className="text-sm opacity-50 transition hover:opacity-75"
              style={{ color: "#3a2b33" }}
            >
              Ver tratamientos →
            </a>
          </motion.div>
        </div>

        {/* Right: parallax image + SafetyCard */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={textInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <div
            className={styles.parallaxClip}
            style={{
              aspectRatio: "4/5",
              maxWidth: "480px",
              margin: "0 auto",
              boxShadow: "0 40px 100px rgba(58,43,51,0.12)",
            }}
          >
            <motion.div
              style={{ y: imageY, scale: 1.12 }}
              className="absolute inset-0"
            >
              <Image
                src={img("photo-1616394584738-fc6e612e71b9")}
                alt="Tratamiento facial estético en Clínica Lumé"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 480px"
                className="object-cover object-top"
              />
            </motion.div>
            <SafetyCard />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={textInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative z-10 mx-auto pb-8 flex flex-col items-center gap-2"
        aria-hidden
      >
        <div
          className="h-10 w-[1px] overflow-hidden"
          style={{ background: "rgba(58,43,51,0.12)" }}
        >
          <motion.div
            className="h-full w-full"
            style={{ background: "#c98a86", opacity: 0.55 }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear", repeatDelay: 0.2 }}
          />
        </div>
      </motion.div>
    </header>
  );
}

/* ── Results ambient gallery (new section) ──────────────────────────────── */
const ambientImages = [
  { id: "photo-1544005313-94ddf0286df2", alt: "Paciente satisfecha tratamiento facial" },
  { id: "photo-1604881991720-f91add269bed", alt: "Clínica estética ambiente luminoso" },
  { id: "photo-1571019613454-1cb2f99b2d8b", alt: "Resultado natural skinbooster" },
  { id: "photo-1508214751196-bcfd4ca60f91", alt: "Mujer post tratamiento estético" },
  { id: "photo-1512290923902-8a9f81dc236c", alt: "Tratamiento médico facial" },
];

function AmbientGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      aria-label="Galería de resultados"
      className="py-20 sm:py-28 overflow-hidden"
      style={{ background: "rgba(247,244,241,0.5)" }}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between"
        >
          <div>
            <p
              className="mb-2 text-xs uppercase tracking-[0.3em] opacity-55"
              style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
            >
              Resultados
            </p>
            <h2
              className="font-display leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 4vw, 3rem)",
                color: "#3a2b33",
                fontWeight: 400,
              }}
            >
              El detalle que{" "}
              <em style={{ fontStyle: "italic" }}>cambia todo.</em>
            </h2>
          </div>
          <span className={styles.ambientPill + " hidden sm:inline-block"}>
            Desliza →
          </span>
        </motion.div>
      </div>

      {/* Swipe gallery */}
      <div
        className={styles.swipeGallery}
        style={{ paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))", paddingRight: "1.5rem" }}
        role="list"
        aria-label="Imágenes de resultados"
      >
        {ambientImages.map((image, i) => (
          <motion.div
            key={image.id}
            role="listitem"
            initial={{ opacity: 0, x: 24, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
            className={styles.swipeCard + " aspect-[3/4] relative rounded-2xl overflow-hidden"}
            style={{
              width: "min(72vw, 260px)",
              flexShrink: 0,
            }}
          >
            <Image
              src={img(image.id, 600)}
              alt={image.alt}
              fill
              sizes="260px"
              className="object-cover"
            />
            {/* Subtle vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, transparent 55%, rgba(58,43,51,0.28))",
              }}
              aria-hidden
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Testimonios ─────────────────────────────────────────────────────────── */
const quotes = [
  {
    quote: "El resultado fue exactamente lo que esperaba: natural y fresco. La Dra. Rojas me explicó cada paso.",
    author: "M.G., 38 años",
    treatment: "Botox",
  },
  {
    quote: "Primera vez en una clínica de estética y el ambiente me dio mucha confianza. Volveré para mi segunda sesión.",
    author: "P.V., 45 años",
    treatment: "Skinbooster",
  },
  {
    quote: "El diagnóstico personalizado marcó la diferencia. Me dieron un plan real, no solo un procedimiento.",
    author: "A.T., 52 años",
    treatment: "Ácido Hialurónico",
  },
];

function Testimonials() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10% 0px" });
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-8% 0px" });

  return (
    <section aria-label="Testimonios" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
      <div ref={headRef} className="mb-12">
        <motion.p
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 text-xs uppercase tracking-[0.3em] opacity-55"
          style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
        >
          Experiencias reales
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="font-display leading-[0.95]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
            color: "#3a2b33",
            fontWeight: 400,
          }}
        >
          Pacientes que volvieron{" "}
          <em style={{ fontStyle: "italic", fontWeight: 400 }}>a confiar.</em>
        </motion.h2>
      </div>

      <div ref={gridRef} className="grid gap-5 sm:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.blockquote
            key={q.author}
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={gridInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
            className="relative overflow-hidden rounded-2xl px-7 py-7"
            style={{
              background: i === 1 ? "rgba(201,138,134,0.07)" : "rgba(255,255,255,0.7)",
              border: "1px solid rgba(58,43,51,0.08)",
            }}
          >
            {/* Open-quote mark */}
            <span
              aria-hidden
              className="absolute right-5 top-2 font-display text-7xl leading-none opacity-[0.06] select-none"
              style={{ fontFamily: "var(--font-display)", color: "#3a2b33" }}
            >
              &ldquo;
            </span>

            <p
              className="font-display italic text-lg leading-snug relative z-10"
              style={{ fontFamily: "var(--font-display)", color: "#3a2b33", fontWeight: 400 }}
            >
              &ldquo;{q.quote}&rdquo;
            </p>

            <footer className="mt-5 flex items-center gap-2">
              <span
                className="size-1.5 rounded-full"
                style={{ background: "#c98a86" }}
                aria-hidden
              />
              <span
                className="text-[0.6rem] font-medium uppercase tracking-[0.2em] opacity-50"
                style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
              >
                {q.author} · {q.treatment}
              </span>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

/* ── CTA Band ────────────────────────────────────────────────────────────── */
function CtaBand({ onAgenda }: { onAgenda: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      aria-label="Agenda tu cita"
      className="border-y"
      style={{ borderColor: "rgba(58,43,51,0.08)", background: "rgba(201,138,134,0.05)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-6 py-16 text-center sm:px-10 sm:py-20"
      >
        <p
          className="text-xs uppercase tracking-[0.3em] opacity-45"
          style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
        >
          Tu cita en minutos
        </p>
        <h2
          className="font-display leading-[0.93] max-w-lg text-balance"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            color: "#3a2b33",
            fontWeight: 400,
          }}
        >
          Sin llamadas,{" "}
          <em style={{ fontStyle: "italic", color: "#c98a86" }}>sin esperas.</em>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed opacity-55" style={{ color: "#3a2b33" }}>
          Confirma tu cita online y recibe la preparación previa por correo.
        </p>
        <button
          type="button"
          onClick={onAgenda}
          className="rounded-full px-10 py-4 text-sm font-medium tracking-wide text-white transition hover:opacity-85 active:scale-[0.98]"
          style={{ background: "#c98a86" }}
        >
          Agendar evaluación
        </button>
      </motion.div>
    </section>
  );
}

/* ── Inline agenda ───────────────────────────────────────────────────────── */
function InlineAgenda() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="agenda"
      ref={ref}
      aria-label="Agenda online"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 text-center"
      >
        <p
          className="mb-3 text-xs uppercase tracking-[0.3em] opacity-55"
          style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
        >
          Agenda online
        </p>
        <h2
          className="font-display leading-[0.93]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
            color: "#3a2b33",
            fontWeight: 400,
          }}
        >
          Tu cita{" "}
          <em style={{ fontStyle: "italic", color: "#c98a86" }}>en minutos.</em>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed opacity-55" style={{ color: "#3a2b33" }}>
          También puedes agendar directamente aquí, sin abrir el formulario flotante.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl"
        style={{
          background: "white",
          border: "1px solid rgba(58,43,51,0.08)",
          boxShadow: "0 16px 64px rgba(58,43,51,0.07)",
        }}
      >
        <ReservationWidget
          config={booking}
          accentClass="bg-[#c98a86] text-white"
          buttonClass="bg-[#c98a86] text-white"
          className="border-none rounded-none"
        />
        <BorderBeam size={140} duration={9} colorFrom="#c98a86" colorTo="#d8a48f" borderWidth={1.5} />
      </motion.div>
    </section>
  );
}

/* ── Mobile sticky CTA ───────────────────────────────────────────────────── */
function CtaRail({ onAgenda }: { onAgenda: () => void }) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden"
      style={{
        background: "rgba(247,244,241,0.95)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(58,43,51,0.08)",
      }}
    >
      <div className="px-5 py-3">
        <button
          type="button"
          onClick={onAgenda}
          className="w-full rounded-full py-3.5 text-sm font-medium tracking-wide text-white transition hover:opacity-85"
          style={{ background: "#c98a86" }}
        >
          Agendar evaluación
        </button>
      </div>
    </div>
  );
}

/* ── Nav ─────────────────────────────────────────────────────────────────── */
function Nav({ onAgenda }: { onAgenda: () => void }) {
  return (
    <nav
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: "rgba(247,244,241,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(58,43,51,0.07)",
      }}
    >
      <ReadingProgress />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-[0.6rem] uppercase tracking-[0.22em] opacity-35 transition hover:opacity-65"
            style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
          >
            ← STRIMO
          </Link>
          <span
            className="hidden h-3 w-px opacity-15 sm:block"
            style={{ background: "#3a2b33" }}
            aria-hidden
          />
          <span
            className="font-display text-xl"
            style={{ fontFamily: "var(--font-display)", color: "#3a2b33", fontWeight: 400 }}
          >
            Clínica Lumé
          </span>
        </div>

        <div className="hidden items-center gap-6 sm:flex">
          {[
            ["#tratamientos", "Tratamientos"],
            ["#equipo", "Equipo"],
            ["#agenda", "Agenda"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-xs uppercase tracking-[0.18em] opacity-50 transition hover:opacity-85"
              style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={onAgenda}
            className="rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] transition hover:bg-[#c98a86] hover:border-[#c98a86] hover:text-white"
            style={{
              borderColor: "#c98a86",
              color: "#c98a86",
              fontFamily: "var(--font-body)",
            }}
          >
            Agendar
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function ClinicaDemo() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div
      className={`${display.variable} ${body.variable} relative min-h-screen`}
      style={{ ...theme, background: "#f7f4f1", color: "#3a2b33" }}
    >
      {/* Mauve cursor spotlight — rAF, desktop only */}
      <CursorGlow />

      <Nav onAgenda={openModal} />
      <ClinicaHero onAgenda={openModal} />
      <TrustStrip />
      <TreatmentExplorer onAgenda={openModal} />
      <AmbientGallery />
      <DoctorDossier />
      <ReassureGrid />
      <Testimonials />
      <CtaBand onAgenda={openModal} />
      <InlineAgenda />

      {/* Footer */}
      <footer className="px-6 py-14 sm:px-10" style={{ background: "#3a2b33" }}>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p
              className="font-display text-2xl"
              style={{ fontFamily: "var(--font-display)", color: "#f7f4f1", fontWeight: 400 }}
            >
              Clínica Lumé
            </p>
            <p className="mt-1 text-sm opacity-50" style={{ color: "#f7f4f1" }}>
              Av. Vitacura 3451, of. 702 · Vitacura, Santiago
            </p>
            <p
              className="mt-0.5 text-xs opacity-25"
              style={{ color: "#f7f4f1", fontFamily: "var(--font-body)" }}
            >
              Contenido ficticio · demo por STRIMO
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <nav
              className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.15em] opacity-45"
              style={{ color: "#f7f4f1" }}
            >
              <a href="#tratamientos" className="transition hover:opacity-80">Tratamientos</a>
              <a href="#equipo" className="transition hover:opacity-80">Equipo</a>
              <a href="#agenda" className="transition hover:opacity-80">Agenda</a>
            </nav>
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.2em] opacity-35 transition hover:opacity-70"
              style={{ color: "#f7f4f1" }}
            >
              ← STRIMO
            </Link>
          </div>
        </div>
      </footer>

      <CtaRail onAgenda={openModal} />
      <AgendaModal isOpen={modalOpen} onClose={closeModal} config={booking} />
    </div>
  );
}
