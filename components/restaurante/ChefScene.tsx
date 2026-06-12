"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import styles from "./brasa.module.css";

const img = (id: string, w = 900, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ChefScene() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      id="cocina"
      className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">

        {/* Glass panel — texto + stats */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: EASE }}
          className={`relative rounded-3xl p-8 sm:p-10 ${styles.glassPanel} ${styles.glassSheen}`}
        >
          <p className="mb-3 text-[0.65rem] uppercase tracking-[0.38em] text-[var(--accent)]">
            La cocina
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
              lineHeight: 1.04,
            }}
            className="text-balance"
          >
            El producto manda.
            <br />
            <em className="italic" style={{ fontWeight: 400 }}>
              La brasa lo revela.
            </em>
          </h2>

          {/* Hairline ámbar */}
          <motion.div
            className="my-7 h-px"
            style={{
              background: "linear-gradient(to right, var(--accent), transparent)",
              transformOrigin: "left",
              opacity: 0.45,
            }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          />

          <p className="text-pretty leading-loose opacity-72" style={{ fontSize: "1rem" }}>
            Matías Donoso recorre cada semana los mercados de La Vega y los fundos
            del Bío-Bío. Lo que llega a la cocina determina el menú de esa noche.
            Sin importaciones, sin catálogo fijo: solo la temporada y lo que los
            productores tienen para ofrecer.
          </p>
          <p className="mt-4 text-pretty leading-loose opacity-72" style={{ fontSize: "1rem" }}>
            La brasa de manzano y espino es el hilo conductor. Cada tiempo pasa
            por el fuego. El humo, la costra, el caramelizado: la firma de Brasa.
          </p>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t pt-7" style={{ borderColor: "rgba(202,162,74,0.18)" }}>
            {[
              ["8", "tiempos"],
              ["12", "productores"],
              ["2014", "desde"],
            ].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span
                  style={{
                    fontFamily: "var(--font-display), ui-serif",
                    color: "var(--accent)",
                    fontSize: "1.8rem",
                    lineHeight: 1,
                  }}
                >
                  {n}
                </span>
                <span className="text-[0.6rem] uppercase tracking-[0.22em] opacity-45">{l}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Retrato en penumbra con luz de vela */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative"
        >
          {/* Gradiente radial de vela */}
          <div
            className={`absolute inset-0 rounded-2xl pointer-events-none z-10 ${styles.candleGlow}`}
            style={{
              background:
                "radial-gradient(ellipse 55% 70% at 68% 80%, rgba(202,162,74,0.2) 0%, transparent 70%)",
            }}
            aria-hidden
          />

          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src={img("photo-1517248135467-4c7edcad34c4")}
              alt="Chef Matías Donoso en la cocina de Brasa"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Penumbra */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(12,10,9,0.35) 0%, rgba(12,10,9,0.05) 55%, rgba(12,10,9,0.65) 100%)",
              }}
              aria-hidden
            />

            {/* Chef name — upgraded glass badge */}
            <div
              className={`absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-4 ${styles.glassPanel}`}
              style={{ borderColor: "rgba(202,162,74,0.25)" }}
            >
              <p
                className="text-[0.58rem] uppercase tracking-[0.3em]"
                style={{ color: "rgba(239,231,216,0.55)" }}
              >
                Chef propietario
              </p>
              <p
                style={{ fontFamily: "var(--font-display), ui-serif", fontSize: "1.2rem", color: "#efe7d8" }}
                className="mt-0.5"
              >
                Matías Donoso
              </p>
              <p
                className="mt-1 text-[0.62rem] uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)", opacity: 0.8 }}
              >
                Santiago · desde 2014
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
