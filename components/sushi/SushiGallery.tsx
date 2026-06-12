"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useLang } from "./LangProvider";
import styles from "./sushi.module.css";

const img = (id: string, w = 1100, q = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SushiGallery() {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Parallax marcado, direcciones opuestas
  const yA = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["14%", "-14%"]);
  const yC = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={ref}
      aria-label="Galería de ambiente — Nami"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: "#0a0c11" }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Composición escalonada de 3 imágenes que se solapan */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">

          {/* Imagen A — alta izquierda */}
          <motion.div
            className="relative lg:col-span-5 lg:row-span-2"
            style={{ y: reduced ? "0%" : yA }}
            initial={reduced ? false : { opacity: 0, clipPath: "inset(6% 0 6% 0 round 20px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0 round 20px)" }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 1, ease }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src={img("photo-1555396273-367ea4eb4db5", 900)}
                alt={t("gallery.alt1")}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(8,9,12,0.4), transparent 55%)" }}
                aria-hidden
              />
            </div>
          </motion.div>

          {/* Panel de cita de vidrio (solapa, centro) */}
          <motion.div
            className="relative z-20 -mt-6 lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:-ml-12 lg:mt-16 lg:self-start"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
          >
            <div className={`${styles.glassLight} ${styles.glassSheen} relative overflow-hidden rounded-3xl p-8 sm:p-10`}>
              <span
                className="mb-4 block text-[0.6rem] uppercase tracking-[0.32em]"
                style={{ color: "rgba(122,90,30,0.9)", fontFamily: "var(--font-body)" }}
              >
                波 · Nami
              </span>
              <p
                className="whitespace-pre-line leading-[1.12]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.4rem, 3vw, 2.3rem)",
                  color: "#1a1712",
                  fontWeight: 400,
                }}
              >
                {t("gallery.quote")}
              </p>
            </div>
          </motion.div>

          {/* Imagen B — derecha arriba */}
          <motion.div
            className="relative lg:col-span-4 lg:col-start-9 lg:row-start-1"
            style={{ y: reduced ? "0%" : yB }}
            initial={reduced ? false : { opacity: 0, clipPath: "inset(8% 0 8% 0 round 20px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0 round 20px)" }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 1, ease, delay: 0.1 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={img("photo-1498654896293-37aacf113fd9", 800)}
                alt={t("gallery.alt2")}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Imagen C — derecha abajo, solapa con B */}
          <motion.div
            className="relative lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:-mt-10"
            style={{ y: reduced ? "0%" : yC }}
            initial={reduced ? false : { opacity: 0, clipPath: "inset(8% 0 8% 0 round 20px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0 round 20px)" }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 1, ease, delay: 0.18 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image
                src={img("photo-1562802378-063ec186a863", 900)}
                alt={t("gallery.alt3")}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(8,9,12,0.35), transparent 50%)" }}
                aria-hidden
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
