"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import type { BookingConfig } from "@/components/booking/types";
import styles from "./hotel.module.css";
import { SectionLabel } from "./SectionLabel";

type Props = {
  config: BookingConfig;
  isOpen?: boolean;
};

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BookingCounter({ config }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="reservar"
      ref={ref}
      aria-label="Reserva tu estadía"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32"
      style={{ background: "#0c0f12" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: EASE }}
      >
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3">
            <SectionLabel>Reserva directa</SectionLabel>
          </div>
          <h2
            className="font-display"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "#f0ece3",
              fontWeight: 300,
            }}
          >
            Conserjería ·{" "}
            <em style={{ fontStyle: "italic", fontWeight: 400 }}>su estadía</em>
          </h2>
          <p
            className="mt-3 max-w-md text-sm leading-relaxed"
            style={{ color: "rgba(240,236,227,0.48)", fontFamily: "var(--font-body)" }}
          >
            Mejor tarifa garantizada al reservar aquí. Sin intermediarios, sin comisiones.
          </p>
        </div>

        {/* Widget container — glass panel */}
        <div
          className={`relative overflow-hidden rounded-3xl ${styles.glassPanel} ${styles.glassSheen}`}
        >
          <div
            className="border-b px-8 py-5"
            style={{ borderColor: "rgba(201,168,106,0.12)" }}
          >
            <p
              className="text-xs uppercase tracking-[0.25em]"
              style={{ color: "rgba(240,236,227,0.35)", fontFamily: "var(--font-body)" }}
            >
              Conserjería · Reserva directa
            </p>
          </div>

          {/* Force light text inside the dark glass widget */}
          <div style={{ color: "#f0ece3" }}>
            <ReservationWidget
              config={config}
              accentClass="bg-[#c9a86a] text-[#0c0f12]"
              buttonClass="bg-[#c9a86a] text-[#0c0f12]"
              className="border-none rounded-none"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
