"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import styles from "./hotel.module.css";
import { SectionLabel } from "./SectionLabel";

const img = (id: string, w = 600, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Experience = {
  num: string;
  title: string;
  desc: string;
  imgId: string;
};

const experiences: Experience[] = [
  {
    num: "01",
    title: "Spa frente al mar",
    desc: "Rituales con algas y sal marina del Pacífico. Cabina privada con vista al horizonte.",
    imgId: "photo-1544161515-4ab6ce6db874",
  },
  {
    num: "02",
    title: "Cava subterránea",
    desc: "Catas privadas de cepas del Valle de Casablanca. El enólogo de la casa como anfitrión.",
    imgId: "photo-1510812431401-41d2bd2722f3",
  },
  {
    num: "03",
    title: "Mesa del chef",
    desc: "Menú de temporada con producto de productores locales. Solo ocho comensales.",
    imgId: "photo-1414235077428-338989a2e8c0",
  },
  {
    num: "04",
    title: "Navegación al atardecer",
    desc: "Velero privado por la costa al caer el sol. Champagne y tabla de quesos incluidos.",
    imgId: "photo-1505118380757-91f5f5632de0",
  },
];

type RowProps = {
  exp: Experience;
  index: number;
  onHover: (idx: number | null) => void;
  isHovered: boolean;
};

function LedgerRow({ exp, index, onHover, isHovered }: RowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.09 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(index)}
      onBlur={() => onHover(null)}
      className="group cursor-pointer border-t py-7"
      style={{ borderColor: "rgba(201,168,106,0.12)" }}
      role="listitem"
      tabIndex={0}
      aria-label={exp.title}
    >
      <div className="grid grid-cols-[3rem_1fr_auto] items-start gap-6 sm:grid-cols-[3rem_1fr_1fr]">
        {/* Number */}
        <span
          className="font-display text-lg"
          style={{
            color: "#c9a86a",
            fontFamily: "var(--font-display)",
            opacity: isHovered ? 1 : 0.3,
            transition: "opacity 0.3s",
          }}
        >
          {exp.num}
        </span>

        <div>
          <h3
            className="font-display leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
              color: isHovered ? "#f0ece3" : "rgba(240,236,227,0.72)",
              transition: "color 0.3s",
            }}
          >
            {exp.title}
          </h3>
          <p
            className="mt-2 max-w-sm text-sm leading-relaxed"
            style={{ color: "rgba(240,236,227,0.4)", fontFamily: "var(--font-body)" }}
          >
            {exp.desc}
          </p>
        </div>

        {/* Arrow */}
        <div className="hidden sm:flex flex-col items-end pt-0.5 gap-2">
          <span
            className="text-xs uppercase tracking-[0.2em]"
            style={{
              color: "#c9a86a",
              fontFamily: "var(--font-body)",
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? "translateX(0)" : "translateX(-6px)",
              transition: "opacity 0.3s, transform 0.3s",
            }}
            aria-hidden
          >
            Ver →
          </span>
        </div>
      </div>

      {/* Accent hairline — expands on hover */}
      <motion.div
        className="mt-1 h-px"
        style={{ background: "#c9a86a", transformOrigin: "left", opacity: 0.45 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      />
    </motion.div>
  );
}

export function ExperienceLedger() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });

  const hovered = hoveredIdx !== null ? experiences[hoveredIdx] : null;

  return (
    <section
      id="experiencias"
      ref={sectionRef}
      aria-label="Experiencias Casa Marea"
      className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32"
      style={{ background: "#0c0f12" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-4"
      >
        <div className="mb-3">
          <SectionLabel>Experiencias</SectionLabel>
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
          Días que no caben en una postal.
        </h2>
      </motion.div>

      <div className="relative lg:grid lg:grid-cols-[1fr_320px] lg:gap-16">
        {/* Ledger list */}
        <div role="list">
          {experiences.map((exp, i) => (
            <LedgerRow
              key={exp.num}
              exp={exp}
              index={i}
              onHover={setHoveredIdx}
              isHovered={hoveredIdx === i}
            />
          ))}
          <div
            className="border-t"
            style={{ borderColor: "rgba(201,168,106,0.12)" }}
            aria-hidden
          />
        </div>

        {/* Floating image — desktop only, in glass panel */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            {hovered ? (
              <motion.div
                key={hovered.num}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${styles.glassPanel}`}
              >
                <Image
                  src={img(hovered.imgId)}
                  alt={hovered.title}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(12,15,18,0.7), transparent)",
                  }}
                  aria-hidden
                />
              </motion.div>
            ) : (
              <div
                className={`aspect-[4/5] rounded-2xl ${styles.glass}`}
                style={{ borderColor: "rgba(201,168,106,0.08)" }}
                aria-hidden
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
