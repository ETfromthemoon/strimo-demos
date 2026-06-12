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

const EASE = [0.16, 1, 0.3, 1] as const;
const BG = "#0c0f12";
const ACCENT = "#c9a86a";

const OCEAN_IMG =
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=2400&q=85";

export function CoastalImmersion() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 30, restDelta: 0.0005 });

  const scale = useTransform(p, [0, 1], [1.02, 2.6]);
  const imgX = useTransform(p, [0, 1], ["0%", "-4%"]);
  const imgY = useTransform(p, [0, 1], ["0%", "3%"]);
  const overlay = useTransform(p, [0, 0.45, 1], [0.22, 0.48, 0.82]);

  const kickerO = useTransform(p, [0, 0.06, 0.18, 0.3], [0, 1, 1, 0]);
  const kickerY = useTransform(p, [0, 0.1], [20, 0]);

  // Line 1
  const l1o = useTransform(p, [0.12, 0.26, 0.86, 0.97], [0, 1, 1, 0]);
  const l1b = useTransform(p, [0.12, 0.26], ["blur(16px)", "blur(0px)"]);
  const l1y = useTransform(p, [0.12, 0.26], [40, 0]);
  // Line 2
  const l2o = useTransform(p, [0.22, 0.36, 0.86, 0.97], [0, 1, 1, 0]);
  const l2b = useTransform(p, [0.22, 0.36], ["blur(16px)", "blur(0px)"]);
  const l2y = useTransform(p, [0.22, 0.36], [40, 0]);
  // Line 3 (accent)
  const l3o = useTransform(p, [0.32, 0.46, 0.86, 0.97], [0, 1, 1, 0]);
  const l3b = useTransform(p, [0.32, 0.46], ["blur(16px)", "blur(0px)"]);
  const l3y = useTransform(p, [0.32, 0.46], [40, 0]);

  const detailO = useTransform(p, [0.52, 0.64, 0.86, 0.96], [0, 1, 1, 0]);
  const lineScaleX = useTransform(p, [0.52, 0.72], [0, 1]);

  if (reduced) {
    return (
      <section
        className="relative overflow-hidden"
        style={{ background: BG }}
        aria-label="El Pacífico entra por la ventana"
      >
        <div className="relative h-[80vh] w-full">
          <Image
            src={OCEAN_IMG}
            alt="Vista cenital del océano Pacífico"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(12,15,18,0.58)" }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p
              className="mb-5 text-xs uppercase tracking-[0.45em]"
              style={{ color: ACCENT, fontFamily: "var(--font-body)" }}
            >
              Zapallar · Litoral Central
            </p>
            <h2
              className="leading-[1.02]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem,6vw,4.5rem)",
                color: "#f0ece3",
                fontWeight: 300,
              }}
            >
              El Pacífico entra por la ventana.
            </h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: "320vh", background: BG }}
      aria-label="El Pacífico entra por la ventana"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Parallax image wrapper — parallax on outer, NO entrance animation here */}
        <motion.div
          className="absolute inset-0"
          style={{ scale, x: imgX, y: imgY }}
        >
          <Image
            src={OCEAN_IMG}
            alt="Vista cenital del océano Pacífico"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Dark overlay grows with scroll */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: overlay, background: BG }}
          aria-hidden
        />

        {/* Radial vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 35%, rgba(12,15,18,0.72) 100%)",
          }}
          aria-hidden
        />

        {/* Text layers — entrance animations on inner children (no y conflict) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.p
            style={{
              opacity: kickerO,
              y: kickerY,
              color: ACCENT,
              fontFamily: "var(--font-body)",
            }}
            className="mb-6 text-xs uppercase tracking-[0.45em]"
          >
            Zapallar · Litoral Central
          </motion.p>

          <h2
            className="leading-[0.98] tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem,8vw,7rem)",
              fontWeight: 300,
              color: "#f0ece3",
              textShadow: "0 4px 40px rgba(0,0,0,0.55)",
            }}
          >
            <motion.span
              className="block"
              style={{ opacity: l1o, y: l1y, filter: l1b }}
            >
              El Pacífico
            </motion.span>
            <motion.span
              className="block"
              style={{ opacity: l2o, y: l2y, filter: l2b }}
            >
              entra por
            </motion.span>
            <motion.span
              className="block not-italic"
              style={{
                opacity: l3o,
                y: l3y,
                filter: l3b,
                color: ACCENT,
                fontWeight: 600,
              }}
            >
              la ventana.
            </motion.span>
          </h2>

          <motion.div
            className="mt-9 h-px w-24"
            style={{
              scaleX: lineScaleX,
              transformOrigin: "center",
              background: `linear-gradient(to right, transparent, ${ACCENT}, transparent)`,
            }}
            aria-hidden
          />

          <motion.p
            style={{
              opacity: detailO,
              color: "rgba(240,236,227,0.65)",
              fontFamily: "var(--font-body)",
            }}
            className="mt-6 text-xs uppercase tracking-[0.32em]"
          >
            14 suites · vista Pacífico · Zapallar, Chile
          </motion.p>
        </div>
      </div>
    </section>
  );
}
