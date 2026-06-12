"use client";

/**
 * MetricGridSwiss — mejoras de 21st.dev:
 * · Corner brackets (Dark Grid): esquinas latón que aparecen al hover de cada celda
 * · Glow accent line: la DrawLine pulsa al entrar en viewport
 * · Badge: pulsing animation en el indicador de avance de obra
 */

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { CountUpNumber } from "./CountUpNumber";
import { DrawLine } from "./DrawLine";

interface MetricItem {
  num: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

const METRICS: MetricItem[] = [
  { num: 6900, prefix: "UF ", suffix: "", label: "Precio desde", decimals: 0 },
  { num: 180, suffix: " m²", label: "Superficie máxima", decimals: 0 },
  { num: 48, suffix: "", label: "Unidades totales", decimals: 0 },
  { num: 38, suffix: "%", label: "Plusvalía 5 años", decimals: 0 },
];

const ACCENT = "var(--accent, #9a7339)";
const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Corner bracket (Dark Grid pattern, latón MIRADOR) ────────────────────── */
function CellBracket({ pos, visible }: { pos: string; visible: boolean }) {
  const isTop = pos.startsWith("t");
  const isLeft = pos.endsWith("l");
  return (
    <motion.div
      className="pointer-events-none absolute z-10"
      style={{
        width: 10,
        height: 10,
        top: isTop ? 8 : "auto",
        bottom: !isTop ? 8 : "auto",
        left: isLeft ? 8 : "auto",
        right: !isLeft ? 8 : "auto",
        borderTop: isTop ? `1.5px solid var(--accent, #9a7339)` : undefined,
        borderBottom: !isTop ? `1.5px solid var(--accent, #9a7339)` : undefined,
        borderLeft: isLeft ? `1.5px solid var(--accent, #9a7339)` : undefined,
        borderRight: !isLeft ? `1.5px solid var(--accent, #9a7339)` : undefined,
      }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.3 }}
      transition={{ duration: 0.24, ease: EASE }}
    />
  );
}

export function MetricGridSwiss() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="metricas" ref={ref} className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32">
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

        {/* Statement izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-4">
            01 · El proyecto
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display), ui-sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem,4.5vw,3.8rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
            }}
            className="text-balance"
          >
            Arquitectura que dialoga
            <br />
            con la cordillera.
          </h2>
          <DrawLine
            className="h-px w-full mt-8 mb-8"
            style={{ background: "rgba(26,25,22,0.12)" }}
            delay={0.3}
          />
          <p
            className="text-pretty leading-relaxed opacity-65"
            style={{ maxWidth: "42ch", fontSize: "0.95rem" }}
          >
            Mirador es un proyecto residencial concebido para quienes valoran la privacidad,
            el paisaje y la arquitectura honesta. Doce pisos de hormigón visto, vidrio y
            madera nativa que desaparecen en el entorno. Terminaciones europeas, tecnología
            domótica y conserjería de primer nivel.
          </p>
          <p className="mt-4 text-[0.7rem] opacity-45" style={{ letterSpacing: "0.04em" }}>
            +38% de plusvalía en Lo Barnechea en los últimos 5 años
          </p>
        </motion.div>

        {/* Métricas Swiss con corner brackets en hover (Dark Grid pattern) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        >
          <div
            className="grid grid-cols-2"
            style={{ border: "1px solid rgba(26,25,22,0.14)" }}
          >
            {METRICS.map((m, i) => (
              <div
                key={m.label}
                className="relative p-7 transition-colors duration-300"
                style={{
                  borderRight: i % 2 === 0 ? "1px solid rgba(26,25,22,0.14)" : "none",
                  borderBottom: i < 2 ? "1px solid rgba(26,25,22,0.14)" : "none",
                  background: hoveredIdx === i ? "rgba(154,115,57,0.04)" : "transparent",
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Corner brackets — Dark Grid pattern, latón */}
                {["tl", "tr", "bl", "br"].map((pos) => (
                  <CellBracket key={pos} pos={pos} visible={hoveredIdx === i} />
                ))}

                {/* Accent line — glows on hover */}
                <DrawLine
                  className="h-px w-full mb-5"
                  style={{
                    background: ACCENT,
                    opacity: hoveredIdx === i ? 0.85 : 0.5,
                    transition: "opacity 0.3s ease",
                  }}
                  delay={i * 0.12}
                />

                <p
                  style={{
                    fontFamily: "var(--font-display), ui-sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                    color: ACCENT,
                    letterSpacing: "-0.01em",
                    lineHeight: 1,
                  }}
                >
                  <CountUpNumber
                    target={m.num}
                    prefix={m.prefix ?? ""}
                    suffix={m.suffix ?? ""}
                    decimals={m.decimals ?? 0}
                  />
                </p>
                <p className="mt-2 text-[0.6rem] uppercase tracking-[0.22em] opacity-45">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Badge avance con pulsing dot */}
          <div
            className="mt-4 flex items-center gap-4 px-6 py-4"
            style={{
              border: "1px solid rgba(154,115,57,0.25)",
              background: "rgba(154,115,57,0.05)",
            }}
          >
            {/* Pulsing indicator */}
            <div className="relative flex-shrink-0">
              <span
                className="absolute inline-flex h-2.5 w-2.5 rounded-full opacity-75 animate-ping"
                style={{ background: "var(--accent, #9a7339)" }}
              />
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ background: "var(--accent, #9a7339)" }}
              />
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: ACCENT }}>
                Avance de obra: 65%
              </p>
              <p className="text-[0.62rem] opacity-45 mt-0.5">Entrega estimada Q3 2026</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
