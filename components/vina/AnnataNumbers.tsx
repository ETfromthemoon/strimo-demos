"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { NumberTicker } from "@/components/magicui/number-ticker";

type Stat = { value?: string; num?: number; suffix?: string; label: string };

const stats: Stat[] = [
  { value: "1936", label: "Año de fundación" },
  { num: 280, suffix: " ha", label: "De viñedo propio" },
  { num: 23, label: "Premios internacionales" },
  { value: "4ª gen.", label: "Familia Alieris" },
];

function StatValue({ s }: { s: Stat }) {
  if (s.num !== undefined) {
    return (
      <>
        <NumberTicker value={s.num} />
        {s.suffix ?? ""}
      </>
    );
  }
  return <>{s.value}</>;
}

type Props = { isVertical?: boolean };

export function AnnataNumbers({ isVertical = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  if (isVertical) {
    return (
      <div
        ref={ref}
        className="grid grid-cols-2 gap-x-8 gap-y-10 px-6 py-16 sm:grid-cols-4 sm:px-10"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
          >
            <p
              className="font-display leading-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem, 6vw, 5rem)",
                color: "#b8893f",
              }}
            >
              <StatValue s={s} />
            </p>
            <p
              className="mt-2 text-xs uppercase tracking-[0.2em] opacity-55"
              style={{ color: "#e8e0d2", fontFamily: "var(--font-body)" }}
            >
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    );
  }

  // Horizontal version — one big number at a time, centered in panel
  return (
    <div
      ref={ref}
      className="flex h-full flex-col items-center justify-center gap-10 px-12 sm:gap-16"
    >
      <div className="grid grid-cols-2 gap-x-16 gap-y-12 sm:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
            className="text-center"
          >
            <p
              className="font-display leading-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 8vw, 9rem)",
                color: "#b8893f",
              }}
            >
              <StatValue s={s} />
            </p>
            <p
              className="mt-3 text-xs uppercase tracking-[0.22em]"
              style={{ color: "#e8e0d2", fontFamily: "var(--font-body)", opacity: 0.75 }}
            >
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
