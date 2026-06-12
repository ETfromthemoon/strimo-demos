"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useLang } from "./LangProvider";
import styles from "./sushi.module.css";

const img = (id: string, w = 2400, q = 88) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const IMMERSION_IMG = "photo-1553621042-f6e147245754"; // bandeja cenital de variedad

/**
 * Inmersión cenital — zoom dolly cinemático controlado por scroll.
 * La sección mide 320vh; dentro, un lienzo fijo (sticky) hace zoom sobre la
 * imagen mientras el texto se revela por capas. El scrub se suaviza con spring.
 */
export function CenitalImmersion() {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Scrub suavizado (movimiento mantequilla)
  const p = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0005,
  });

  // ── Zoom dolly + deriva ───────────────────────────────────────────────────
  const scale = useTransform(p, [0, 1], [1.02, 2.55]);
  const imgX = useTransform(p, [0, 1], ["0%", "-4%"]);
  const imgY = useTransform(p, [0, 1], ["0%", "3%"]);
  const overlay = useTransform(p, [0, 0.45, 1], [0.28, 0.46, 0.78]);

  // ── Texto por capas ───────────────────────────────────────────────────────
  const kickerOpacity = useTransform(p, [0, 0.06, 0.18, 0.3], [0, 1, 1, 0]);
  const kickerY = useTransform(p, [0, 0.1], [20, 0]);

  // Cada línea entra escalonada (opacity + y + blur) y se mantiene hasta el final
  const l1o = useTransform(p, [0.12, 0.26, 0.86, 0.97], [0, 1, 1, 0]);
  const l1b = useTransform(p, [0.12, 0.26], ["blur(16px)", "blur(0px)"]);
  const l1y = useTransform(p, [0.12, 0.26], [40, 0]);

  const l2o = useTransform(p, [0.22, 0.36, 0.86, 0.97], [0, 1, 1, 0]);
  const l2b = useTransform(p, [0.22, 0.36], ["blur(16px)", "blur(0px)"]);
  const l2y = useTransform(p, [0.22, 0.36], [40, 0]);

  const l3o = useTransform(p, [0.32, 0.46, 0.86, 0.97], [0, 1, 1, 0]);
  const l3b = useTransform(p, [0.32, 0.46], ["blur(16px)", "blur(0px)"]);
  const l3y = useTransform(p, [0.32, 0.46], [40, 0]);

  const detailO = useTransform(p, [0.52, 0.64, 0.86, 0.96], [0, 1, 1, 0]);
  const lineScaleX = useTransform(p, [0.52, 0.72], [0, 1]);

  if (reduced) {
    // Fallback estático: imagen + frase, sin zoom ni pin
    return (
      <section
        aria-label={t("immersion.kicker")}
        className="relative overflow-hidden"
        style={{ background: "#08090c" }}
      >
        <div className="relative h-[80vh] w-full">
          <Image
            src={img(IMMERSION_IMG, 1800)}
            alt="Detalle cenital de las piezas — Nami"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(8,9,12,0.55)" }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p
              className="mb-5 text-xs uppercase tracking-[0.4em]"
              style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
            >
              {t("immersion.kicker")}
            </p>
            <h2
              className="leading-[1.02]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 6vw, 4.5rem)",
                color: "#f0ede6",
                fontWeight: 300,
              }}
            >
              {t("immersion.line1")} {t("immersion.line2")} {t("immersion.line3")}
            </h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      aria-label={t("immersion.kicker")}
      className="relative"
      style={{ height: "320vh", background: "#08090c" }}
    >
      {/* Lienzo fijo */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Imagen con zoom dolly */}
        <motion.div
          className="absolute inset-0"
          style={{ scale, x: imgX, y: imgY }}
        >
          <Image
            src={img(IMMERSION_IMG)}
            alt="Detalle cenital de las piezas — Nami"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Overlay oscurecedor progresivo */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: overlay, background: "#08090c" }}
          aria-hidden
        />
        {/* Vignette + tinte para drama */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 35%, rgba(8,9,12,0.7) 100%)",
          }}
          aria-hidden
        />
        {/* Grano */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "180px 180px",
          }}
          aria-hidden
        />

        {/* Texto por capas */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.p
            style={{ opacity: kickerOpacity, y: kickerY, color: "#d4a843", fontFamily: "var(--font-body)" }}
            className="mb-6 text-xs uppercase tracking-[0.45em]"
          >
            {t("immersion.kicker")}
          </motion.p>

          <h2
            className="leading-[0.98] tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem, 8vw, 7rem)",
              fontWeight: 300,
              color: "#f0ede6",
              textShadow: "0 4px 40px rgba(0,0,0,0.5)",
            }}
          >
            <motion.span className="block" style={{ opacity: l1o, y: l1y, filter: l1b }}>
              {t("immersion.line1")}
            </motion.span>
            <motion.span className="block" style={{ opacity: l2o, y: l2y, filter: l2b }}>
              {t("immersion.line2")}
            </motion.span>
            <motion.span
              className="block not-italic"
              style={{ opacity: l3o, y: l3y, filter: l3b, color: "#d4a843", fontWeight: 600 }}
            >
              {t("immersion.line3")}
            </motion.span>
          </h2>

          {/* Hairline + detalle */}
          <motion.div
            className="mt-9 h-px w-24"
            style={{
              scaleX: lineScaleX,
              transformOrigin: "center",
              background: "linear-gradient(to right, transparent, #d4a843, transparent)",
            }}
            aria-hidden
          />
          <motion.p
            style={{ opacity: detailO, color: "rgba(240,237,230,0.7)", fontFamily: "var(--font-body)" }}
            className="mt-6 text-xs uppercase tracking-[0.32em]"
          >
            {t("immersion.detail")}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
