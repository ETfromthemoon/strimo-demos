"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { DrawLine } from "./DrawLine";

const DISTANCES = [
  { time: "3 min", place: "Clínica Las Condes" },
  { time: "5 min", place: "Colegio Wenlock" },
  { time: "8 min", place: "Mall Parque Arauco" },
  { time: "10 min", place: "Las Condes centro" },
  { time: "15 min", place: "Aeropuerto SCL" },
  { time: "20 min", place: "Centro de Santiago" },
];

export function LocationPlan() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="ubicacion"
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
          04 · Ubicación
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display), ui-sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Lo Barnechea · Conectividad
        </h2>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        {/* Plano estilizado — SVG de retícula */}
        <div
          className="relative overflow-hidden"
          style={{ border: "1px solid rgba(0,0,0,0.1)", aspectRatio: "4/3" }}
        >
          {/* Retícula de fondo SVG */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 400 300"
            aria-hidden="true"
          >
            {/* Grid lines */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`h${i}`}
                x1="0" y1={i * 37.5}
                x2="400" y2={i * 37.5}
                stroke="rgba(0,0,0,0.07)"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`v${i}`}
                x1={i * 40} y1="0"
                x2={i * 40} y2="300"
                stroke="rgba(0,0,0,0.07)"
                strokeWidth="0.5"
              />
            ))}
            {/* Carretera principal */}
            <DrawLineSVG inView={inView} d="M 40 250 L 200 200 L 360 100" delay={0.2} />
            <DrawLineSVG inView={inView} d="M 40 150 L 200 170 L 360 180" delay={0.35} />
            {/* Marcador MIRADOR */}
            <circle cx="200" cy="150" r="8" fill="rgba(154,115,57,0.25)" />
            <circle cx="200" cy="150" r="3" fill="#9a7339" />
            {/* Label */}
            <text x="212" y="147" fontSize="8" fill="#9a7339" fontFamily="monospace" letterSpacing="0.05em">
              MIRADOR
            </text>
            {/* Puntos de interés */}
            {[
              { x: 80, y: 240, label: "Las Condes" },
              { x: 300, y: 260, label: "Parque Arauco" },
              { x: 350, y: 60, label: "Cordillera" },
            ].map((p) => (
              <g key={p.label}>
                <circle cx={p.x} cy={p.y} r="2.5" fill="rgba(0,0,0,0.3)" />
                <text x={p.x + 5} y={p.y + 4} fontSize="6" fill="rgba(0,0,0,0.4)" fontFamily="monospace">
                  {p.label}
                </text>
              </g>
            ))}
            {/* Norte */}
            <text x="370" y="18" fontSize="7" fill="rgba(0,0,0,0.35)" fontFamily="monospace">N</text>
            <line x1="374" y1="20" x2="374" y2="30" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
            <polygon points="374,20 371,27 374,24 377,27" fill="rgba(0,0,0,0.25)" />
          </svg>
        </div>

        {/* Tabla de distancias */}
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.28em] opacity-40 mb-5">
            Tiempos de desplazamiento
          </p>
          <div style={{ border: "1px solid rgba(0,0,0,0.1)" }}>
            {DISTANCES.map((d, i) => (
              <motion.div
                key={d.place}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: i < DISTANCES.length - 1 ? "1px solid rgba(0,0,0,0.07)" : "none" }}
              >
                <span className="text-sm opacity-65">{d.place}</span>
                <span
                  className="text-sm font-medium tabular-nums"
                  style={{ color: "var(--accent)" }}
                >
                  {d.time}
                </span>
              </motion.div>
            ))}
          </div>
          <p className="mt-3 text-[0.58rem] opacity-30">
            Tiempos estimados en vehículo, sin tráfico · Acceso directo Av. La Dehesa
          </p>
        </div>
      </div>
    </section>
  );
}

/* SVG path animado */
function DrawLineSVG({ inView, d, delay }: { inView: boolean; d: string; delay: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="rgba(154,115,57,0.35)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="400"
      strokeDashoffset={inView ? "0" : "400"}
      style={{
        transition: `stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
      }}
    />
  );
}
