"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import styles from "./hotel.module.css";
import { SectionLabel } from "./SectionLabel";

const img = (id: string, w = 1000, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
};

function TiltCard({ children, className = "" }: TiltCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * -5, y: cx * 5 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 240, damping: 30 }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

export function AtmosphereDiptych() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-12% 0px" });
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1Raw = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y2Raw = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const y1 = reduced ? 0 : y1Raw;
  const y2 = reduced ? 0 : y2Raw;

  return (
    <section
      id="la-casa"
      ref={sectionRef}
      aria-label="La casa"
      className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:px-10 sm:py-28"
      style={{ background: "#0c0f12" }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-14"
      >
        <SectionLabel>La casa</SectionLabel>
      </motion.div>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Image 1 — parallax + tilt */}
        <TiltCard className="relative aspect-[3/4] overflow-hidden rounded-3xl">
          <motion.div
            style={reduced ? undefined : { y: y1 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="absolute inset-0"
          >
            <Image
              src={img("photo-1571003123894-1f0594d2b5d9", 1000)}
              alt="Terraza y piscina de borde infinito Casa Marea"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
            {/* Bronze vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 55%, rgba(12,15,18,0.55) 100%)",
              }}
              aria-hidden
            />
          </motion.div>
        </TiltCard>

        {/* Text + Image 2 */}
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
          >
            <h2
              className="font-display leading-tight text-balance"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
                color: "#f0ece3",
                fontWeight: 300,
              }}
            >
              Construida para desaparecer en el paisaje.
            </h2>
            <p
              className="mt-5 leading-relaxed text-pretty text-sm"
              style={{ color: "rgba(240,236,227,0.58)", fontFamily: "var(--font-body)" }}
            >
              Piedra de cantera local, maderas nativas y ventanales que enmarcan el horizonte.
              El equipo de diseño trabajó cinco años para que cada sala sintiera que el océano
              y los jardines son parte del mobiliario.
            </p>

            {/* Stats — NumberTicker on numeric values */}
            <div className="mt-10 flex gap-10">
              {[
                { num: 14, label: "suites", suffix: "" },
                { num: 5, label: "años de diseño", suffix: "" },
              ].map(({ num, label, suffix }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.48 }}
                >
                  <p
                    className="font-display leading-none"
                    style={{
                      color: "#c9a86a",
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                    }}
                  >
                    {inView && !reduced ? (
                      <NumberTicker value={num} />
                    ) : (
                      num
                    )}
                    {suffix}
                  </p>
                  <p
                    className="mt-1 text-[0.62rem] uppercase tracking-[0.25em]"
                    style={{
                      color: "rgba(240,236,227,0.38)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {label}
                  </p>
                </motion.div>
              ))}
              {/* Infinite horizon stat — no ticker, just decorative */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
              >
                <p
                  className="font-display leading-none"
                  style={{
                    color: "#c9a86a",
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  }}
                >
                  ∞
                </p>
                <p
                  className="mt-1 text-[0.62rem] uppercase tracking-[0.25em]"
                  style={{
                    color: "rgba(240,236,227,0.38)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  horizonte
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Image 2 — tilt + parallax, glass caption overlay */}
          <TiltCard className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <motion.div
              style={reduced ? undefined : { y: y2 }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={img("photo-1618773928121-c32242e63f39", 900)}
                alt="Interior sereno — Suite Casa Marea"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 50%, rgba(12,15,18,0.5) 100%)",
                }}
                aria-hidden
              />
            </motion.div>

            {/* Glass caption */}
            <div
              className={`absolute bottom-4 left-4 right-4 rounded-2xl px-4 py-3 ${styles.glassPanel}`}
            >
              <p
                className="text-xs uppercase tracking-[0.22em]"
                style={{ color: "rgba(240,236,227,0.55)", fontFamily: "var(--font-body)" }}
              >
                Diseño · Maderas nativas · Piedra local
              </p>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
