"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useLang } from "./LangProvider";
import { NumberTicker } from "@/components/magicui/number-ticker";
import styles from "./sushi.module.css";

const img = (id: string, w = 900, q = 84) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const CHEF_IMG = "photo-1581349485608-9469926a8e5e";
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ChefPhilosophy() {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["14%", "-14%"]);

  const stats = [
    { value: 48, label: "chef.stat1_label" },
    { value: 12, label: "chef.stat2_label" },
    { value: 15, label: "chef.stat3_label" },
  ] as const;

  return (
    <section
      ref={ref}
      aria-label={t("chef.kicker")}
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: "#08090c" }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="relative grid items-center gap-0 lg:grid-cols-12">

          {/* Imagen chef — columna derecha, grande */}
          <motion.div
            className="relative lg:col-span-7 lg:col-start-6"
            initial={reduced ? false : { opacity: 0, clipPath: "inset(10% 0% 10% 0% round 24px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, ease }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/12]">
              <motion.div className="absolute inset-[-9%]" style={{ y: reduced ? "0%" : imgY }}>
                <Image
                  src={img(CHEF_IMG)}
                  alt="Chef Hiroshi Yamada — Nami Sushi Bar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top"
                />
              </motion.div>
              {/* Atmósfera cálida */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 55% at 70% 78%, rgba(212,168,67,0.14), transparent 70%), linear-gradient(135deg, rgba(8,9,12,0.3) 0%, transparent 55%, rgba(8,9,12,0.5) 100%)",
                }}
                aria-hidden
              />
            </div>
          </motion.div>

          {/* Panel de vidrio que invade la imagen (overlap).
              Parallax en el wrapper, animación de entrada en el interior. */}
          <motion.div
            className="relative z-10 mx-6 -mt-20 sm:mx-10 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-0 lg:-mr-16"
            style={{ y: reduced ? undefined : panelY }}
          >
           <motion.div
            initial={reduced ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-18% 0px" }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
           >
            <div className={`${styles.glassPanel} ${styles.glassSheen} relative overflow-hidden rounded-3xl p-8 sm:p-12`}>
              <p
                className="mb-5 text-xs uppercase tracking-[0.35em]"
                style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
              >
                {t("chef.kicker")}
              </p>
              <h2
                className="mb-7 whitespace-pre-line leading-[1.02] tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.9rem, 4.2vw, 3.4rem)",
                  color: "#f0ede6",
                  fontWeight: 300,
                }}
              >
                {t("chef.title")}
              </h2>
              <p
                className="mb-4 max-w-md text-sm leading-relaxed"
                style={{ color: "rgba(240,237,230,0.7)", fontFamily: "var(--font-body)" }}
              >
                {t("chef.p1")}
              </p>
              <p
                className="max-w-md text-sm leading-relaxed"
                style={{ color: "rgba(240,237,230,0.7)", fontFamily: "var(--font-body)" }}
              >
                {t("chef.p2")}
              </p>

              {/* Stats */}
              <div
                className="mt-10 grid grid-cols-3 gap-px"
                style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
              >
                {stats.map(({ value, label }) => (
                  <div key={label} className="flex flex-col gap-1 pt-6 pr-4">
                    <NumberTicker
                      value={value}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                        color: "#d4a843",
                        fontWeight: 300,
                        lineHeight: 1,
                      }}
                    />
                    <span
                      className="text-[0.66rem] uppercase tracking-[0.12em] leading-snug"
                      style={{ color: "rgba(240,237,230,0.45)", fontFamily: "var(--font-body)" }}
                    >
                      {t(label)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Firma */}
              <div className="mt-9 flex items-center gap-3">
                <div
                  className="h-px w-10"
                  style={{ background: "linear-gradient(to right, #d4a843, transparent)" }}
                  aria-hidden
                />
                <span
                  className="text-sm"
                  style={{ fontFamily: "var(--font-display)", color: "rgba(240,237,230,0.85)", fontWeight: 300 }}
                >
                  Hiroshi Yamada
                </span>
              </div>
            </div>
           </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
