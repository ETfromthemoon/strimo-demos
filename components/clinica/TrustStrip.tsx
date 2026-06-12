"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { NumberTicker } from "@/components/magicui/number-ticker";

const metrics = [
  { num: 2400, prefix: "+", suffix: "", label: "Procedimientos realizados" },
  { num: 98, prefix: "", suffix: "%", label: "Pacientes que recomiendan" },
  { num: 8, prefix: "", suffix: " años", label: "De experiencia médica" },
  { num: 100, prefix: "", suffix: "%", label: "Profesionales titulados" },
];

export function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      aria-label="Métricas de confianza"
      className="border-y"
      style={{
        borderColor: "rgba(58,43,51,0.08)",
        background: "rgba(247,244,241,0.6)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-center">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="flex items-baseline gap-2.5 px-5 py-2"
            >
              {i > 0 && (
                <span
                  className="mr-5 hidden h-5 w-px sm:block"
                  style={{ background: "rgba(58,43,51,0.12)" }}
                  aria-hidden
                />
              )}
              <span
                className="font-display font-medium"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#c98a86",
                  fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                }}
              >
                {m.prefix}
                <NumberTicker value={m.num} delay={i * 0.08} />
                {m.suffix}
              </span>
              <span
                className="text-[0.65rem] uppercase tracking-[0.18em] opacity-55"
                style={{ color: "#3a2b33", fontFamily: "var(--font-body)" }}
              >
                {m.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
