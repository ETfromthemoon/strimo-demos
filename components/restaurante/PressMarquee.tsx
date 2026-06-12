"use client";

import { useReducedMotion } from "motion/react";
import { Marquee } from "@/components/magicui/marquee";

const PRESS_ITEMS = [
  { label: "Forbes Chile", note: "Top 10 Restaurantes 2024" },
  { label: "El Mercurio", note: "★★★★★ — Excepcional" },
  { label: "Bon Appétit", note: "One to Watch 2024" },
  { label: "Wikén", note: "Mejor menú degustación" },
  { label: "Santiago A Table", note: "Premio Excelencia 2024" },
  { label: "Forbes Chile", note: "Top 10 Restaurantes 2024" },
  { label: "El Mercurio", note: "★★★★★ — Excepcional" },
  { label: "Bon Appétit", note: "One to Watch 2024" },
  { label: "Wikén", note: "Mejor menú degustación" },
  { label: "Santiago A Table", note: "Premio Excelencia 2024" },
];

export function PressMarquee() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="overflow-hidden border-y border-current/10 py-5"
      aria-label="Reconocimientos de prensa"
    >
      {prefersReduced ? (
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6">
          {PRESS_ITEMS.slice(0, 5).map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="text-[0.75rem] uppercase tracking-[0.22em]">{item.label}</span>
              <span className="text-[0.68rem] opacity-45">— {item.note}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div
          className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
          aria-hidden="true"
        >
          <Marquee pauseOnHover repeat={3} className="[--duration:36s] [--gap:3.5rem]">
            {PRESS_ITEMS.slice(0, 5).map((item, i) => (
              <span key={i} className="flex shrink-0 items-center gap-4">
                <span style={{ color: "var(--accent)" }} className="text-[0.65rem]">
                  ✦
                </span>
                <span className="text-[0.78rem] uppercase tracking-[0.24em]">
                  {item.label}
                </span>
                <span className="text-[0.72rem] opacity-45">— {item.note}</span>
              </span>
            ))}
          </Marquee>
        </div>
      )}
    </div>
  );
}
