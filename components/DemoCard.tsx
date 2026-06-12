"use client";

/**
 * DemoCard — home showcase card con patrones de animación de 21st.dev:
 * · Corner brackets (Dark Grid): esquinas doradas que aparecen en hover
 * · Cursor spotlight (Nexus Hero): glow radial que sigue el mouse (DOM directo, sin re-render)
 * · Spring image (Elite Plan Card): escala con spring, no CSS transition
 * · Arrow fill + gold underline: feedback inmediato en hover
 */

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const GOLD = "#c9a86a";
const EASE = [0.16, 1, 0.3, 1] as const;

const imgUrl = (id: string, w = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ── Corner bracket (Dark Grid pattern, adapted gold) ─────────────────────── */
function CornerBracket({ pos, visible }: { pos: string; visible: boolean }) {
  const isTop = pos.startsWith("t");
  const isLeft = pos.endsWith("l");
  return (
    <motion.div
      className="pointer-events-none absolute z-30"
      style={{
        width: 14,
        height: 14,
        top: isTop ? 14 : "auto",
        bottom: !isTop ? 14 : "auto",
        left: isLeft ? 14 : "auto",
        right: !isLeft ? 14 : "auto",
        borderTop: isTop ? `1.5px solid ${GOLD}` : undefined,
        borderBottom: !isTop ? `1.5px solid ${GOLD}` : undefined,
        borderLeft: isLeft ? `1.5px solid ${GOLD}` : undefined,
        borderRight: !isLeft ? `1.5px solid ${GOLD}` : undefined,
      }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.35 }}
      transition={{ duration: 0.26, ease: EASE }}
    />
  );
}

/* ── Main card ────────────────────────────────────────────────────────────── */
type DemoCardProps = {
  href: string;
  brand: string;
  niche: string;
  line: string;
  imgId: string;
  n: string;
  wide?: boolean;
};

export function DemoCard({ href, brand, niche, line, imgId, n, wide }: DemoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  // Spotlight ref — DOM-direct manipulation to avoid re-renders at 60fps
  const spotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  /* Cursor spotlight — Nexus Hero pattern ---------------------------------- */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || !spotRef.current) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.background = `radial-gradient(340px circle at ${x}px ${y}px, rgba(201,168,106,0.13), transparent 65%)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={href} className="group relative block overflow-hidden rounded-3xl">

        {/* Corner brackets — Dark Grid pattern */}
        {["tl", "tr", "bl", "br"].map((pos) => (
          <CornerBracket key={pos} pos={pos} visible={hovered} />
        ))}

        {/* Cursor spotlight — zero re-renders via direct DOM write */}
        <div
          ref={spotRef}
          className="pointer-events-none absolute inset-0 z-20 rounded-3xl"
          style={{ opacity: hovered ? 1 : 0, transition: "opacity 0.4s ease" }}
          aria-hidden
        />

        {/* Image — spring parallax (Elite Plan Card pattern) */}
        <div className={`relative ${wide ? "aspect-[16/9] md:aspect-[2.4/1]" : "aspect-[4/3]"}`}>
          <motion.div
            className="absolute inset-0 will-change-transform"
            animate={{ scale: hovered ? 1.055 : 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <Image
              src={imgUrl(imgId, wide ? 1800 : 1100)}
              alt={`${brand} — ${niche}`}
              fill
              sizes={wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
        </div>

        {/* Content overlay */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-7 sm:p-9">

          {/* Top row: number + arrow */}
          <div className="flex items-start justify-between">
            {/* Number — sube 4px y se ilumina en hover */}
            <motion.span
              className="text-sm tracking-[0.3em]"
              style={{ fontVariantNumeric: "tabular-nums", color: "rgba(244,241,234,0.5)" }}
              animate={{ y: hovered ? -4 : 0, opacity: hovered ? 0.9 : 0.5 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {n}
            </motion.span>

            {/* Arrow — fill gold on hover */}
            <motion.span
              className="grid size-10 place-items-center rounded-full border"
              animate={{
                borderColor: hovered ? GOLD : "rgba(255,255,255,0.25)",
                backgroundColor: hovered ? GOLD : "transparent",
                color: hovered ? "#0b0b0d" : "#ffffff",
              }}
              transition={{ duration: 0.22 }}
            >
              <ArrowUpRight className="size-4" />
            </motion.span>
          </div>

          {/* Bottom: niche / brand / tagline */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em]" style={{ color: GOLD }}>
              {niche}
            </p>

            <h2
              className="mt-2 text-3xl sm:text-4xl font-light leading-tight"
              style={{ fontFamily: "var(--font-display, Georgia, serif)", color: "#f4f1ea" }}
            >
              {brand}
            </h2>

            {/* Tagline — slides up + opacidad en hover */}
            <motion.p
              className="mt-1.5 text-sm"
              style={{ color: "rgba(244,241,234,0.7)" }}
              animate={{ y: hovered ? 0 : 3, opacity: hovered ? 0.8 : 0.6 }}
              transition={{ duration: 0.32, ease: EASE }}
            >
              {line}
            </motion.p>

            {/* Gold underline — crece desde la izquierda (Elite Plan pattern) */}
            <motion.div
              className="mt-3 h-px"
              style={{ background: GOLD, transformOrigin: "left" }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
