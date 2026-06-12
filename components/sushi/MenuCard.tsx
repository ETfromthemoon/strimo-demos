"use client";

import React, { useRef, useCallback, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { Sparkles, Star, Leaf, Sprout, Flame } from "lucide-react";
import { useLang } from "./LangProvider";
import { formatPrice } from "@/lib/sushiStorage";
import type { MenuItem, Badge, Lang } from "@/lib/sushiStorage";
import styles from "./sushi.module.css";

const img = (id: string, w = 600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const BADGE_ICON: Record<Badge, React.ReactElement> = {
  nuevo: <Sparkles size={10} strokeWidth={1.5} />,
  popular: <Star size={10} strokeWidth={1.5} />,
  "sin-gluten": <Leaf size={10} strokeWidth={1.5} />,
  vegano: <Sprout size={10} strokeWidth={1.5} />,
  picante: <Flame size={10} strokeWidth={1.5} />,
};

const BADGE_COLORS: Record<Badge, string> = {
  nuevo: "rgba(212,168,67,0.18)",
  popular: "rgba(212,168,67,0.18)",
  "sin-gluten": "rgba(72,160,100,0.18)",
  vegano: "rgba(72,160,100,0.18)",
  picante: "rgba(194,59,46,0.18)",
};
const BADGE_TEXT: Record<Badge, string> = {
  nuevo: "#d4a843",
  popular: "#d4a843",
  "sin-gluten": "#48a064",
  vegano: "#48a064",
  picante: "#c23b2e",
};

type Props = {
  item: MenuItem;
  index: number;
  lang: Lang;
};

export const MenuCard = React.memo(function MenuCard({ item, index, lang }: Props) {
  const { t } = useLang();
  const reduced = useReducedMotion() ?? false;
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  // ── Tilt 3D (patrón DoctorDossier) ────────────────────────────────────────
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spring = { stiffness: 200, damping: 24, mass: 0.5 };
  const rotateY = useSpring(rawX, spring);
  const rotateX = useSpring(rawY, spring);

  // Glare: interpola entre 2 strings completos (no template strings)
  const glareBackground = useTransform(
    rawX,
    [-7, 7],
    [
      "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.45), transparent 55%)",
      "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.45), transparent 55%)",
    ]
  );
  const glareOpacity = useTransform(rawX, (v) => Math.min(Math.abs(v) * 0.04, 0.3));

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      rawX.set(((e.clientX - cx) / (rect.width / 2)) * 7);
      rawY.set(-((e.clientY - cy) / (rect.height / 2)) * 7);
    },
    [rawX, rawY]
  );

  const handleLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const tiltStyle = reduced ? undefined : { rotateX, rotateY, transformPerspective: 1000 };

  const isUnavailable = !item.available;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: reduced ? 0 : index * 0.06,
      }}
      style={tiltStyle}
      onMouseMove={reduced ? undefined : handleMove}
      onMouseLeave={reduced ? undefined : handleLeave}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      aria-label={item.name[lang]}
    >
      {/* Card surface — vidrio */}
      <div
        className={`${styles.glass} ${styles.glassSheen} relative flex flex-col h-full`}
        style={{ borderRadius: "1rem" }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
          {/* Shimmer placeholder */}
          {!imgLoaded && (
            <div
              className={styles.shimmer}
              style={{ position: "absolute", inset: 0, borderRadius: "1rem 1rem 0 0" }}
              aria-hidden
            />
          )}
          <Image
            src={img(item.imgId)}
            alt={item.name[lang]}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
              imgLoaded ? styles.cardImgLoaded : styles.cardImg
            }`}
            onLoad={() => setImgLoaded(true)}
          />
          {/* Depth gradient */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(8,9,12,0.55) 0%, transparent 45%)",
            }}
            aria-hidden
          />
          {/* Glare overlay */}
          {!reduced && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{ background: glareBackground, opacity: glareOpacity }}
              aria-hidden
            />
          )}
          {/* Unavailable overlay */}
          {isUnavailable && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(8,9,12,0.6)", backdropFilter: "blur(2px)" }}
            >
              <span
                className="rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.15em]"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(240,237,230,0.6)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {t("menu.unavailable")}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 gap-2 p-4">
          {/* Badges */}
          {item.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.badges.map((badge) => (
                <span
                  key={badge}
                  className={styles.badge}
                  style={{
                    background: BADGE_COLORS[badge],
                    color: BADGE_TEXT[badge],
                    border: `1px solid ${BADGE_TEXT[badge]}33`,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {BADGE_ICON[badge]}
                  {t(`badge.${badge}`)}
                </span>
              ))}
            </div>
          )}

          {/* Name */}
          <h3
            className="leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              color: "#f0ede6",
              fontWeight: 400,
            }}
          >
            {item.name[lang]}
          </h3>

          {/* Description */}
          <p
            className="text-sm leading-relaxed flex-1"
            style={{
              color: "rgba(240,237,230,0.55)",
              fontFamily: "var(--font-body)",
            }}
          >
            {item.desc[lang]}
          </p>

          {/* Price */}
          <div
            className="mt-auto pt-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 500,
                color: "#d4a843",
                letterSpacing: "-0.01em",
              }}
            >
              {formatPrice(item.price)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
});
