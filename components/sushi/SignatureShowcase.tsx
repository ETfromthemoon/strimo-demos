"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useLang } from "./LangProvider";
import styles from "./sushi.module.css";

const img = (id: string, w = 1100, q = 84) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Piece = {
  num: string;
  imgId: string;
  nameKey: string;
  statementKey: string;
  detailKey: string;
  /** lado del panel de vidrio respecto a la imagen */
  side: "left" | "right";
};

const PIECES: Piece[] = [
  {
    num: "01",
    imgId: "photo-1579871494447-9811cf80d66c",
    nameKey: "showcase.p1.name",
    statementKey: "showcase.p1.statement",
    detailKey: "showcase.p1.detail",
    side: "right",
  },
  {
    num: "02",
    imgId: "photo-1611143669185-af224c5e3252",
    nameKey: "showcase.p2.name",
    statementKey: "showcase.p2.statement",
    detailKey: "showcase.p2.detail",
    side: "left",
  },
  {
    num: "03",
    imgId: "photo-1562802378-063ec186a863",
    nameKey: "showcase.p3.name",
    statementKey: "showcase.p3.statement",
    detailKey: "showcase.p3.detail",
    side: "right",
  },
];

function SignaturePiece({ piece, index }: { piece: Piece; index: number }) {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax: imagen y panel a velocidades distintas (sutil para no romper el overlap)
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const numY = useTransform(scrollYProgress, [0, 1], ["32%", "-32%"]);

  const panelLeft = piece.side === "left";

  return (
    <div
      ref={ref}
      className="relative grid items-center gap-0 lg:grid-cols-12"
    >
      {/* Imagen cenital grande */}
      <motion.div
        className={`relative lg:col-span-8 ${panelLeft ? "lg:col-start-5" : "lg:col-start-1"}`}
        initial={reduced ? false : { opacity: 0, clipPath: "inset(8% 8% 8% 8% round 24px)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.1, ease }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/10]">
          <motion.div className="absolute inset-[-10%]" style={{ y: reduced ? "0%" : imgY }}>
            <Image
              src={img(piece.imgId)}
              alt={t(piece.nameKey)}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </motion.div>
          {/* Tinte para fundir con el fondo */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(8,9,12,0.45), transparent 50%)",
            }}
            aria-hidden
          />
        </div>

        {/* Número editorial gigante (parallax, detrás del panel) */}
        <motion.span
          className={`pointer-events-none absolute -top-16 hidden select-none lg:block ${
            panelLeft ? "right-4" : "left-4"
          }`}
          style={{
            y: reduced ? "0%" : numY,
            fontFamily: "var(--font-display)",
            fontSize: "clamp(6rem, 12vw, 12rem)",
            fontWeight: 300,
            color: "rgba(212,168,67,0.12)",
            lineHeight: 1,
          }}
          aria-hidden
        >
          {piece.num}
        </motion.span>
      </motion.div>

      {/* Panel de vidrio flotante que invade la imagen (overlap).
          El parallax va en el wrapper; la animación de entrada en el interior
          (evita el conflicto de la propiedad `y`). */}
      <motion.div
        className={`relative z-10 mx-6 -mt-16 sm:mx-10 lg:col-span-5 lg:mx-0 lg:mt-0 lg:row-start-1 ${
          panelLeft
            ? "lg:col-start-1 lg:-mr-24"
            : "lg:col-start-8 lg:-ml-24"
        }`}
        style={{ y: reduced ? undefined : panelY }}
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-18% 0px" }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
        >
          <div className={`${styles.glassPanel} ${styles.glassSheen} relative overflow-hidden rounded-3xl p-8 sm:p-10`}>
            <span
              className="mb-4 block text-[0.6rem] uppercase tracking-[0.3em]"
              style={{ color: "rgba(212,168,67,0.85)", fontFamily: "var(--font-body)" }}
            >
              {piece.num} · {t(piece.detailKey)}
            </span>
            <h3
              className="mb-5 leading-[0.95]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 300,
                color: "#f0ede6",
              }}
            >
              {t(piece.nameKey)}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(240,237,230,0.7)", fontFamily: "var(--font-body)" }}
            >
              {t(piece.statementKey)}
            </p>

            {/* Hairline dorada */}
            <div
              className="mt-7 h-px w-16"
              style={{ background: "linear-gradient(to right, #d4a843, transparent)" }}
              aria-hidden
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function SignatureShowcase() {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;

  return (
    <section
      aria-label={t("showcase.title")}
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: "#0a0c11" }}
    >
      {/* Glow ambiental superior */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(212,168,67,0.06), transparent 65%)",
          filter: "blur(40px)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <motion.p
            className="mb-4 text-xs uppercase tracking-[0.4em]"
            style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            {t("showcase.kicker")}
          </motion.p>
          <motion.h2
            className="whitespace-pre-line leading-[0.95] tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem, 6vw, 5rem)",
              fontWeight: 300,
              color: "#f0ede6",
            }}
            initial={reduced ? false : { opacity: 0, y: 26, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
          >
            {t("showcase.title")}
          </motion.h2>
        </div>

        {/* Piezas */}
        <div className="flex flex-col gap-24 lg:gap-20">
          {PIECES.map((piece, i) => (
            <SignaturePiece key={piece.num} piece={piece} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
