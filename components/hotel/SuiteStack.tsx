"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { clp } from "@/lib/utils";
import styles from "./hotel.module.css";
import { SectionLabel } from "./SectionLabel";

const img = (id: string, w = 1400, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Suite = {
  name: string;
  price: number;
  meters: string;
  desc: string;
  imgId: string;
};

const suites: Suite[] = [
  {
    name: "Suite Deluxe Vista Mar",
    price: 320000,
    meters: "62 m²",
    desc: "Terraza privada sobre el acantilado y tina de inmersión con vista al Pacífico. Sábanas de lino 600 hilos y desayuno incluido.",
    imgId: "photo-1582719478250-c89cae4dc85b",
  },
  {
    name: "Suite Jardín",
    price: 240000,
    meters: "48 m²",
    desc: "Refugio entre buganvillas nativas. Patio interior con chimenea de piedra y acceso privado a los jardines colgantes.",
    imgId: "photo-1566073771259-6a8506099945",
  },
  {
    name: "Villa Privada",
    price: 580000,
    meters: "140 m²",
    desc: "Dos dormitorios, piscina templada privada y mayordomo dedicado. El refugio más exclusivo de la costa.",
    imgId: "photo-1520250497591-112f2f40a3f4",
  },
];

type SuiteBandProps = {
  suite: Suite;
  index: number;
};

function SuiteBand({ suite, index }: SuiteBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const imgColRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-14% 0px" });
  const reduced = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Parallax on outer wrapper — no entrance animation here (avoids y conflict)
  const imgParallax = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const panelParallax = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const numParallax = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  const isFlipped = index % 2 === 1;

  // Cursor spotlight on image column
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = imgColRef.current?.getBoundingClientRect();
    if (!rect || !spotRef.current) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(201,168,106,0.14), transparent 65%)`;
  };

  return (
    <div ref={ref} className="relative overflow-hidden" style={{ minHeight: "88vh" }}>

      {/* 12-col grid: image 7 cols, glass panel 5 cols overlapping */}
      <div
        className={`relative flex min-h-[88vh] flex-col lg:grid lg:items-center ${
          isFlipped ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"
        }`}
      >
        {/* Image column — always first in DOM, CSS flips via order */}
        <div
          ref={imgColRef}
          className={`relative min-h-[50vw] lg:min-h-[88vh] overflow-hidden ${
            isFlipped ? "lg:order-2" : "lg:order-1"
          }`}
          onMouseMove={reduced ? undefined : handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Parallax wrapper — entrance animation on inner child */}
          <motion.div
            className="absolute inset-0"
            style={reduced ? undefined : { y: imgParallax }}
          >
            {/* Clip-path reveal — entrance on THIS element (no y conflict since parent owns y) */}
            <motion.div
              className="absolute inset-0"
              initial={
                reduced
                  ? false
                  : { clipPath: "inset(0 0 100% 0 round 0px)" }
              }
              animate={
                inView
                  ? { clipPath: "inset(0 0 0% 0 round 0px)" }
                  : {}
              }
              transition={{ duration: 1.1, ease: EASE, delay: 0.08 }}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ scale: hovered ? 1.04 : 1 }}
                transition={{ type: "spring", stiffness: 130, damping: 22 }}
              >
                <Image
                  src={img(suite.imgId)}
                  alt={suite.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Bottom image vignette */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{
              background:
                "linear-gradient(to top, rgba(12,15,18,0.6), transparent)",
            }}
            aria-hidden
          />

          {/* Cursor spotlight */}
          <div
            ref={spotRef}
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
            style={{ opacity: hovered ? 1 : 0 }}
            aria-hidden
          />
        </div>

        {/* Glass panel — overlaps image with negative margin */}
        <div
          className={`relative z-20 flex flex-col justify-center px-8 py-16 lg:py-0 ${
            isFlipped
              ? "lg:order-1 lg:pr-12 lg:-mr-16"
              : "lg:order-2 lg:pl-12 lg:-ml-16"
          }`}
        >
          {/* Parallax wrapper for panel — no entrance animation */}
          <motion.div
            style={reduced ? undefined : { y: panelParallax }}
            className="relative"
          >
            {/* Oversized numeral watermark — its own slower parallax */}
            <motion.div
              className="pointer-events-none absolute select-none overflow-hidden"
              style={
                reduced
                  ? undefined
                  : {
                      y: numParallax,
                      top: "-1.5rem",
                      [isFlipped ? "right" : "left"]: "-1rem",
                    }
              }
              aria-hidden
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(8rem,18vw,15rem)",
                  fontWeight: 700,
                  color: "rgba(201,168,106,0.06)",
                  lineHeight: 0.8,
                  display: "block",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </motion.div>

            {/* Glass content card — entrance animation on inner (no y conflict) */}
            <div
              className={`relative rounded-3xl p-8 sm:p-10 ${styles.glassPanel} ${styles.glassSheen}`}
            >
              {/* Entrance animation lives on THIS div — parent owns parallax */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
              >
                <p
                  className="mb-3 text-xs uppercase tracking-[0.32em]"
                  style={{ color: "#c9a86a", fontFamily: "var(--font-body)" }}
                >
                  {suite.meters}
                </p>

                <h2
                  className="font-display leading-tight text-balance"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.7rem, 3.8vw, 3.2rem)",
                    color: "#f0ece3",
                    fontWeight: 300,
                  }}
                >
                  {suite.name}
                </h2>

                {/* Hairline — grows in */}
                <motion.div
                  className="my-6 h-px"
                  style={{
                    background: "rgba(201,168,106,0.25)",
                    transformOrigin: "left",
                  }}
                  initial={reduced ? false : { scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.52 }}
                />

                <p
                  className="leading-relaxed text-pretty"
                  style={{
                    color: "rgba(240,236,227,0.65)",
                    fontSize: "0.95rem",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {suite.desc}
                </p>

                <p
                  className="mt-7 font-display text-2xl"
                  style={{ color: "#c9a86a", fontFamily: "var(--font-display)" }}
                >
                  {clp(suite.price)}{" "}
                  <span
                    className="text-sm font-normal uppercase tracking-[0.18em]"
                    style={{
                      color: "rgba(240,236,227,0.38)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    / noche
                  </span>
                </p>

                {/* Animated accent line — expands on hover */}
                <motion.div
                  className="mt-7"
                  style={{
                    height: "1.5px",
                    background: "#c9a86a",
                    transformOrigin: "left",
                  }}
                  animate={{
                    scaleX: hovered ? 1 : 0.18,
                    opacity: hovered ? 0.75 : 0.28,
                  }}
                  transition={{ duration: 0.55, ease: EASE }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section divider */}
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "rgba(201,168,106,0.08)" }}
        aria-hidden
      />
    </div>
  );
}

export function SuiteStack() {
  return (
    <section
      id="suites"
      aria-label="Suites Casa Marea"
      style={{ background: "#0c0f12" }}
    >
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-20 sm:px-10">
        <motion.div
          className="mb-3"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <SectionLabel>Las suites</SectionLabel>
        </motion.div>
        <motion.h2
          className="font-display"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            color: "#f0ece3",
            fontWeight: 300,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
        >
          Catorce suites. Un solo horizonte.
        </motion.h2>
      </div>

      {suites.map((suite, i) => (
        <SuiteBand key={suite.name} suite={suite} index={i} />
      ))}
    </section>
  );
}
