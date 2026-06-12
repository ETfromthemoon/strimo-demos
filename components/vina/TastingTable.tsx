"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import type { BookingConfig } from "@/components/booking/types";

type Props = {
  config: BookingConfig;
};

export function TastingTable({ config }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="cap-reservar"
      ref={ref}
      aria-label="Reserva tu visita"
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: "#1e0a0f" }}
    >
      {/* Decorative background number */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-display opacity-[0.04]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(12rem, 40vw, 40rem)",
            color: "#b8893f",
            lineHeight: 1,
          }}
        >
          04
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 sm:px-10 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] opacity-55"
            style={{ color: "#b8893f", fontFamily: "var(--font-body)" }}
          >
            04 · Reservar
          </p>
          <h2
            className="font-display text-balance leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              color: "#e8e0d2",
            }}
          >
            Reserva tu visita
          </h2>
          <p
            className="mt-3 max-w-md text-sm leading-relaxed opacity-60"
            style={{ color: "#e8e0d2" }}
          >
            Elige la experiencia, el día y el horario. Confirmación inmediata.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mt-10 overflow-hidden rounded-3xl"
          style={{
            background: "rgba(232,224,210,0.04)",
            border: "1px solid rgba(184,137,63,0.18)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
          }}
        >
          <div
            className="border-b px-8 py-5"
            style={{ borderColor: "rgba(232,224,210,0.08)" }}
          >
            <p
              className="text-xs uppercase tracking-[0.25em] opacity-50"
              style={{ color: "#e8e0d2", fontFamily: "var(--font-body)" }}
            >
              Elige experiencia, día y horario
            </p>
          </div>
          <ReservationWidget
            config={config}
            accentClass="bg-[#b8893f] text-[#2a0f14]"
            buttonClass="bg-[#b8893f] text-[#2a0f14]"
            className="border-none rounded-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
