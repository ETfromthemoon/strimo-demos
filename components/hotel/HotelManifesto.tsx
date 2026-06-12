"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HotelManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section
      ref={ref}
      aria-label="Manifiesto"
      className="mx-auto max-w-[44rem] px-6 py-24 sm:px-10 sm:py-32 text-center"
      style={{ background: "#0c0f12" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 1, ease: EASE }}
      >
        {/* Drop cap paragraph */}
        <p
          className="leading-relaxed text-pretty font-display"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.15rem, 2.8vw, 1.65rem)",
            fontWeight: 300,
            color: "rgba(240,236,227,0.82)",
          }}
        >
          <span
            style={{
              float: "left",
              fontSize: "clamp(3.5rem, 8vw, 5.5rem)",
              lineHeight: 0.78,
              marginRight: "0.15em",
              marginBottom: "0.05em",
              color: "#c9a86a",
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontStyle: "italic",
            }}
            aria-hidden="true"
          >
            C
          </span>
          atorce suites. Un solo propósito: que olvides el reloj. Diseñamos cada rincón para que el
          paisaje entre por las ventanas y el tiempo pierda su urgencia. Maderas nativas, piedra del
          lugar, y un equipo que anticipa lo que necesitas antes de que lo pidas. Aquí el lujo no se
          exhibe — <em>se siente</em>.
        </p>

        {/* Hairline — grows from center */}
        <motion.div
          className="mx-auto mt-10 h-px w-24"
          style={{
            background: "linear-gradient(to right, transparent, #c9a86a, transparent)",
            transformOrigin: "center",
            opacity: 0.55,
          }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
        />
      </motion.div>
    </section>
  );
}
