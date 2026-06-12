"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { clp } from "@/lib/utils";
import styles from "./vina.module.css";

const img = (id: string, w = 900, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Experience = {
  title: string;
  price: number;
  duration: string;
  desc: string;
  imgId: string;
  href: string;
};

const experiences: Experience[] = [
  {
    title: "Tour & Cata Clásica",
    price: 28000,
    duration: "2,5 h",
    desc: "Recorre los viñedos a pie, ingresa a la barricería y degusta cuatro vinos de la línea Alieris con maridaje de quesos artesanales.",
    imgId: "photo-1510812431401-41d2bd2722f3",
    href: "#cap-reservar",
  },
  {
    title: "Cata Premium Reserva",
    price: 45000,
    duration: "3 h",
    desc: "Cata vertical de nuestras añadas premiadas. Cabernet Franc 2018, Carmenère 2019 y Gran Reserva 2020. Conducida por el enólogo jefe.",
    imgId: "photo-1516594915697-87eb3b1c14ea",
    href: "#cap-reservar",
  },
  {
    title: "Almuerzo Maridaje",
    price: 72000,
    duration: "4 h",
    desc: "Seis tiempos de cocina de autor con productos del Valle, maridados botella a botella por nuestro sommelier residente.",
    imgId: "photo-1424847651672-bf20a4b0982b",
    href: "#cap-reservar",
  },
];

type Props = { isVertical?: boolean };

export function ExperienceRail({ isVertical = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });

  if (isVertical) {
    return (
      <div ref={ref} className="flex flex-col gap-8 px-6 py-16 sm:px-10">
        {experiences.map((exp, i) => (
          <motion.article
            key={exp.title}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            className={`relative grid gap-6 overflow-hidden rounded-2xl ${styles.glassPanel}`}
          >
            <div className="relative aspect-video">
              <Image
                src={img(exp.imgId)}
                alt={exp.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 pb-7">
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className="font-display text-xl"
                  style={{ fontFamily: "var(--font-display)", color: "#e8e0d2" }}
                >
                  {exp.title}
                </h3>
                <span className="shrink-0 text-sm" style={{ color: "#b8893f" }}>
                  {clp(exp.price)}
                </span>
              </div>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "rgba(232,224,210,0.65)", fontFamily: "var(--font-body)" }}
              >
                {exp.desc}
              </p>
              <a
                href={exp.href}
                className="mt-4 inline-block text-xs uppercase tracking-[0.2em] transition hover:opacity-100"
                style={{ color: "#b8893f", opacity: 0.75 }}
              >
                Reservar →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    );
  }

  // Horizontal cards — scroll within the snap section
  return (
    <div
      ref={ref}
      className="flex h-full items-center gap-5 px-8 sm:px-14"
      style={{ minWidth: "max-content" }}
    >
      {experiences.map((exp, i) => (
        <motion.article
          key={exp.title}
          initial={{ opacity: 0, x: 48 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.15 }}
          className={`group relative flex shrink-0 flex-col overflow-hidden rounded-3xl ${styles.glassPanel} ${styles.glassSheen}`}
          style={{
            width: "clamp(260px,32vw,400px)",
            height: "calc(100svh - 64px - 90px)",
            maxHeight: "540px",
          }}
        >
          {/* Image — top half */}
          <div className="relative h-[48%] overflow-hidden">
            <Image
              src={img(exp.imgId)}
              alt={exp.title}
              fill
              sizes="40vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            {/* Bottom image fade */}
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(18,6,10,0.85), transparent)",
              }}
              aria-hidden
            />
            {/* Duration badge */}
            <div
              className="absolute right-4 top-4 rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em]"
              style={{
                background: "rgba(18,6,10,0.65)",
                border: "1px solid rgba(184,137,63,0.35)",
                color: "#e8e0d2",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              {exp.duration}
            </div>
          </div>

          {/* Text — bottom half */}
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3
                  className="font-display text-xl leading-tight"
                  style={{ fontFamily: "var(--font-display)", color: "#e8e0d2" }}
                >
                  {exp.title}
                </h3>
                <span
                  className="shrink-0 pt-0.5 text-sm font-medium"
                  style={{ color: "#b8893f" }}
                >
                  {clp(exp.price)}
                </span>
              </div>

              {/* Hairline */}
              <div
                className={styles.hairline}
                style={{ marginTop: "0.75rem", marginBottom: "0.75rem" }}
              />

              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(232,224,210,0.7)", fontFamily: "var(--font-body)" }}
              >
                {exp.desc}
              </p>
            </div>

            <a
              href={exp.href}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition hover:opacity-80"
              style={{
                border: "1px solid rgba(184,137,63,0.4)",
                color: "#b8893f",
              }}
            >
              Reservar
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
