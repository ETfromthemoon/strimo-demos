"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScroll, useTransform, motion, useReducedMotion } from "motion/react";

const img = (id: string, w = 1200, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const GALLERY = [
  { id: "photo-1600891964092-4316c288032e", alt: "Plato emblema — tártaro de erizo", wide: true },
  { id: "photo-1559339352-11d035aa65de", alt: "Sala de Brasa al atardecer", wide: false },
  { id: "photo-1592861956120-e524fc739696", alt: "Barra del chef en servicio", wide: false },
];

export function AmbientGallery() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parallax1 = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const parallax2 = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section ref={containerRef} className="overflow-hidden py-6">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
          {/* Imagen principal grande con parallax */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <motion.div
              className="absolute inset-[-8%]"
              style={{ y: prefersReduced ? "0%" : parallax1 }}
            >
              <Image
                src={img(GALLERY[0].id)}
                alt={GALLERY[0].alt}
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          {/* Columna de 2 imágenes */}
          <div className="grid gap-3">
            {GALLERY.slice(1).map((g, i) => (
              <div key={g.id} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <motion.div
                  className="absolute inset-[-8%]"
                  style={{ y: prefersReduced ? "0%" : i === 0 ? parallax2 : parallax1 }}
                >
                  <Image
                    src={img(g.id, 800)}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Imagen a sangre con frase sobre-impresa */}
      <div className="mt-3 px-6 sm:px-10">
        <div className="relative mx-auto max-w-6xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-2xl">
            <Image
              src={img("photo-1546069901-ba9599a7e63c", 1800)}
              alt="Sala central de Brasa con luz de vela"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.1) 60%)",
              }}
            />
            <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12">
              <p
                style={{
                  fontFamily: "var(--font-display), ui-serif, Georgia, serif",
                  fontSize: "clamp(1.5rem, 4vw, 3rem)",
                  lineHeight: 1.15,
                }}
              >
                La sala donde el fuego
                <br />
                <em className="italic" style={{ fontWeight: 400 }}>
                  se convierte en memoria.
                </em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
