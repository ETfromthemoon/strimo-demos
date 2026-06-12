"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import styles from "./brasa.module.css";

const FIRE_IMAGES = [
  { id: "photo-1558030006-450675393462", alt: "Carne madurada a la brasa" },
  { id: "photo-1517248135467-4c7edcad34c4", alt: "Salón de Brasa en penumbra" },
  { id: "photo-1551218808-94e220e084d2", alt: "Plato terminado al fuego" },
];

const img = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export function MaskedVideoHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FIRE_IMAGES.length);
    }, 4200);
    return () => clearInterval(id);
  }, [prefersReduced]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {FIRE_IMAGES.map((img_data, i) => (
        <Image
          key={img_data.id}
          src={img(img_data.id, 1800)}
          alt={img_data.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className={[
            styles.bgSlide,
            i === activeIdx ? styles.bgSlideActive : "",
          ].join(" ")}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      ))}
      {/* Velo dramático */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(12,10,9,0.3) 0%, rgba(12,10,9,0.55) 50%, rgba(12,10,9,0.92) 100%)",
        }}
      />
    </div>
  );
}

export function MaskedTitle() {
  return (
    <h1 className={styles.maskedTitle} aria-label="Brasa">
      Brasa
    </h1>
  );
}
