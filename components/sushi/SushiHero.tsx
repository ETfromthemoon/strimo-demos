"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLang } from "./LangProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import styles from "./sushi.module.css";

const img = (id: string, w = 2000, q = 85) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const HERO_IMG = "photo-1611143669185-af224c5e3252"; // tabla cenital de variedad
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Motivo "gotas" vertical estilo Alinea
const DROPS = [4, 6, 9, 7, 11, 8, 14, 9, 6];

export function SushiHero() {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden"
      style={{ minHeight: "100dvh", background: "#08090c" }}
    >
      {/* ── Imagen cenital full-bleed (protagonista) ─────────────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{ y: reduced ? "0%" : imgY, scale: reduced ? 1 : imgScale }}
      >
        <Image
          src={img(HERO_IMG)}
          alt="Selección cenital de sushi y sashimi — Nami"
          fill
          priority
          sizes="100vw"
          className={`object-cover ${reduced ? "" : styles.kenBurns}`}
        />
      </motion.div>

      {/* Overlays de legibilidad */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: reduced ? 1 : overlayOpacity,
          background:
            "linear-gradient(105deg, rgba(8,9,12,0.92) 0%, rgba(8,9,12,0.72) 32%, rgba(8,9,12,0.32) 60%, rgba(8,9,12,0.55) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to bottom, transparent, #08090c)" }}
        aria-hidden
      />

      {/* ── Header / nav (vidrio) ────────────────────────────────────────────── */}
      <motion.header
        className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 sm:px-10"
        initial={reduced ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease }}
      >
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.28em] transition-opacity hover:opacity-70"
          style={{ color: "rgba(240,237,230,0.6)", fontFamily: "var(--font-body)" }}
        >
          {t("nav.back")}
        </Link>

        <div className="flex flex-col items-center leading-none">
          <span
            className="text-xl tracking-[0.2em] uppercase"
            style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 300 }}
          >
            {t("nav.brand")}
          </span>
          <span
            className="text-[0.55rem] uppercase tracking-[0.38em]"
            style={{ color: "rgba(212,168,67,0.85)", fontFamily: "var(--font-body)" }}
          >
            {t("nav.tagline")}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 sm:flex" aria-label="Navegación Nami">
            {(["nav.menu", "nav.reserve"] as const).map((key) => (
              <a
                key={key}
                href={key === "nav.menu" ? "#menu" : "#reservar"}
                className="text-xs uppercase tracking-[0.22em] transition-colors hover:text-[#d4a843]"
                style={{ color: "rgba(240,237,230,0.6)", fontFamily: "var(--font-body)" }}
              >
                {t(key)}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </motion.header>

      {/* ── Motivo de gotas vertical (firma Alinea) ──────────────────────────── */}
      {!reduced && (
        <motion.div
          className={`${styles.dropTrail} left-[14%] top-[12%] z-10 hidden lg:flex`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          aria-hidden
        >
          {DROPS.map((size, i) => (
            <span
              key={i}
              className={`${styles.drop} ${styles.dropFall}`}
              style={{
                width: size,
                height: size,
                animationDelay: `${i * 0.18}s`,
              }}
            />
          ))}
        </motion.div>
      )}

      {/* ── Contenido editorial ──────────────────────────────────────────────── */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col justify-end px-6 pb-24 sm:px-10 lg:justify-center lg:pb-0"
        style={{ y: reduced ? "0%" : contentY }}
      >
        <div className="max-w-2xl">
          {/* Kanji watermark */}
          <span className={`${styles.kanjiWatermark} z-0`} aria-hidden>
            波
          </span>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="relative mb-7 text-xs uppercase tracking-[0.4em]"
            style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
          >
            {t("hero.kicker")}
          </motion.p>

          <h1
            className="relative leading-[0.88] tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.4rem, 10vw, 9rem)",
              fontWeight: 300,
              color: "#f0ede6",
            }}
          >
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, y: 50, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease, delay: 0.32 }}
            >
              {t("hero.title1")}
            </motion.span>
            <motion.em
              className="block not-italic"
              style={{ fontWeight: 600, color: "#d4a843" }}
              initial={reduced ? false : { opacity: 0, y: 50, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease, delay: 0.46 }}
            >
              {t("hero.title2")}
            </motion.em>
          </h1>

          {/* Panel de vidrio con subtítulo + CTAs */}
          <motion.div
            className={`${styles.glass} ${styles.glassSheen} relative mt-10 inline-flex max-w-md flex-col gap-5 overflow-hidden rounded-2xl p-6`}
            initial={reduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
          >
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(240,237,230,0.78)", fontFamily: "var(--font-body)" }}
            >
              {t("hero.sub")}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: "#d4a843", color: "#08090c", fontFamily: "var(--font-body)" }}
              >
                {t("hero.cta_menu")}
              </a>
              <a
                href="#reservar"
                className="rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all hover:bg-white/10 active:scale-[0.98]"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "rgba(240,237,230,0.85)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {t("hero.cta_reserve")}
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      {!reduced && (
        <motion.div
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          aria-hidden
        >
          <span
            className="text-[0.6rem] uppercase tracking-[0.3em]"
            style={{ color: "rgba(240,237,230,0.4)", fontFamily: "var(--font-body)" }}
          >
            Scroll
          </span>
          <motion.span
            className="h-8 w-px"
            style={{ background: "linear-gradient(to bottom, rgba(212,168,67,0.8), transparent)" }}
            animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </section>
  );
}
