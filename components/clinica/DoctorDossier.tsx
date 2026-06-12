"use client";

import Image from "next/image";
import { useRef, useCallback } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import styles from "./lume.module.css";

const img = (id: string, w = 500, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

type Doctor = {
  name: string;
  title: string;
  reg: string;
  specialty: string;
  imgId: string;
};

const team: Doctor[] = [
  {
    name: "Dra. Camila Rojas",
    title: "Médico Esteta · Directora Clínica",
    reg: "Reg. SIS 45.781",
    specialty:
      "Especialista en medicina regenerativa y tratamientos faciales de alta complejidad. Formada en París y Buenos Aires.",
    imgId: "photo-1594824476967-48c8b964273f",
  },
  {
    name: "Dr. Andrés Soto",
    title: "Médico Cirujano · Estética Facial",
    reg: "Reg. SIS 52.304",
    specialty:
      "Dedicado a rellenos y estructuración facial con enfoque funcional y estético. Miembro de la Sociedad Chilena de Dermatología.",
    imgId: "photo-1612349317150-e413f6a5b16d",
  },
];

/* ── Tilt card ───────────────────────────────────────────────────────────── */
function TiltCard({ doc, delay }: { doc: Doctor; delay: number }) {
  const cardRef = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 28, mass: 0.6 };
  const rotateY = useSpring(rawX, springConfig);
  const rotateX = useSpring(rawY, springConfig);

  // Subtle highlight shift — compute full bg string as motion value
  const glareBackground = useTransform(
    rawX,
    [-8, 8],
    [
      "radial-gradient(circle at 0% 30%, rgba(255,255,255,0.45), transparent 55%)",
      "radial-gradient(circle at 100% 30%, rgba(255,255,255,0.45), transparent 55%)",
    ]
  );
  const glareOpacity = useTransform(rawX, (v) => Math.abs(v) * 0.012);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      rawX.set(dx * 8);   // max ±8 deg
      rawY.set(-dy * 6);  // max ±6 deg
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.article
      ref={cardRef}
      className={styles.tiltCard}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      style={{
        perspective: 900,
        rotateX,
        rotateY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative overflow-hidden rounded-2xl p-6 sm:p-8"
        style={{
          background: "rgba(255,255,255,0.72)",
          border: "1px solid rgba(58,43,51,0.09)",
          boxShadow: "0 4px 32px rgba(58,43,51,0.06)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Glare overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background: glareBackground,
            opacity: glareOpacity,
          }}
          aria-hidden
        />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:gap-8">
          {/* Photo */}
          <div
            className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-40 sm:w-40"
            style={{ border: "1px solid rgba(58,43,51,0.07)" }}
          >
            <Image
              src={img(doc.imgId)}
              alt={doc.name}
              fill
              sizes="160px"
              className="object-cover object-top"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-1">
              <h3
                className="font-display text-2xl sm:text-3xl leading-tight"
                style={{ fontFamily: "var(--font-display)", color: "#3a2b33", fontWeight: 400 }}
              >
                {doc.name}
              </h3>
              <span
                className="rounded-full border px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em]"
                style={{
                  borderColor: "rgba(201,138,134,0.3)",
                  color: "#c98a86",
                  fontFamily: "var(--font-body)",
                }}
              >
                {doc.reg}
              </span>
            </div>
            <p
              className="text-[0.67rem] uppercase tracking-[0.18em] opacity-40 mb-4"
              style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
            >
              {doc.title}
            </p>
            <div
              className="border-t pt-4"
              style={{ borderColor: "rgba(58,43,51,0.07)" }}
            >
              <p className="text-sm leading-relaxed opacity-65" style={{ color: "#3a2b33" }}>
                {doc.specialty}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Section ─────────────────────────────────────────────────────────────── */
export function DoctorDossier() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="equipo"
      aria-label="Equipo médico"
      className="border-y"
      style={{ borderColor: "rgba(58,43,51,0.07)", background: "rgba(255,255,255,0.45)" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
        {/* Header */}
        <div ref={headRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 text-xs uppercase tracking-[0.3em] opacity-55"
            style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
          >
            Nuestro equipo
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="font-display leading-[0.95]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              color: "#3a2b33",
              fontWeight: 400,
            }}
          >
            Médicos reales.{" "}
            <em style={{ fontStyle: "italic", fontWeight: 400 }}>Resultados con respaldo.</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="mt-4 max-w-md text-sm leading-relaxed opacity-50"
            style={{ color: "#3a2b33" }}
          >
            Cada procedimiento lo firma un profesional con registro vigente en el SIS.
          </motion.p>
        </div>

        {/* Cards — hover tilt on desktop, static on mobile */}
        <div className="grid gap-5 sm:grid-cols-2">
          {team.map((doc, i) => (
            <TiltCard key={doc.name} doc={doc} delay={i * 0.12} />
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center text-[0.65rem] uppercase tracking-[0.2em] opacity-30"
          style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
        >
          Todos los procedimientos son realizados únicamente por médicos titulados con registro SIS vigente.
        </motion.p>
      </div>
    </section>
  );
}
