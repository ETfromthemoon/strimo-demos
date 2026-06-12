"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ShieldCheck, Leaf, Cpu, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Seguridad ante todo",
    desc: "Todos nuestros productos son registrados en el ISP y aplicados exclusivamente por médicos certificados.",
    accent: "#c98a86",
  },
  {
    icon: Leaf,
    title: "Resultados naturales",
    desc: "Realzar, no transformar. Evaluamos cada caso para un resultado armónico con tu rostro.",
    accent: "#d8a48f",
  },
  {
    icon: Cpu,
    title: "Tecnología de punta",
    desc: "Equipamiento médico de última generación y protocolos de bioseguridad de nivel hospitalario.",
    accent: "#c98a86",
  },
  {
    icon: Sparkles,
    title: "Experiencia premium",
    desc: "Consulta privada, diagnóstico personalizado y seguimiento post-procedimiento incluido.",
    accent: "#d8a48f",
  },
];

export function ReassureGrid() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10% 0px" });
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-8% 0px" });

  return (
    <section
      aria-label="Por qué elegirnos"
      className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28"
    >
      {/* Header */}
      <div ref={headRef} className="mb-14">
        <motion.p
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 text-xs uppercase tracking-[0.3em] opacity-55"
          style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
        >
          Por qué elegirnos
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.07 }}
          className="font-display leading-[0.95] max-w-xl"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
            color: "#3a2b33",
            fontWeight: 400,
          }}
        >
          Tu tranquilidad,{" "}
          <em style={{ fontStyle: "italic", fontWeight: 400 }}>nuestra prioridad.</em>
        </motion.h2>
      </div>

      {/* Bento-style grid — asymmetric */}
      <div
        ref={gridRef}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
            animate={gridInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
              delay: i * 0.1,
            }}
            className="group relative overflow-hidden rounded-2xl px-6 py-8"
            style={{
              background: i % 2 === 0 ? "rgba(255,255,255,0.72)" : "rgba(247,244,241,0.85)",
              border: "1px solid rgba(58,43,51,0.08)",
            }}
          >
            {/* Corner accent line */}
            <div
              className="absolute left-0 top-0 h-12 w-[2px] rounded-br-full opacity-60"
              style={{ background: p.accent }}
              aria-hidden
            />

            <p.icon
              className="size-5 mb-5"
              style={{ color: p.accent }}
              strokeWidth={1.5}
            />
            <h3
              className="font-display text-xl leading-tight mb-2"
              style={{ fontFamily: "var(--font-display)", color: "#3a2b33", fontWeight: 400 }}
            >
              {p.title}
            </h3>
            <p
              className="text-sm leading-relaxed opacity-60"
              style={{ color: "#3a2b33" }}
            >
              {p.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
