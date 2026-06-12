"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import styles from "./mirador.module.css";

interface DrawLineProps {
  className?: string;
  delay?: number;
  vertical?: boolean;
  style?: React.CSSProperties;
}

export function DrawLine({ className = "", delay = 0, vertical = false, style }: DrawLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const prefersReduced = useReducedMotion();

  const lineClass = vertical
    ? [styles.drawLineVert, inView || prefersReduced ? styles.drawLineVertVisible : ""].join(" ")
    : [styles.drawLine, inView || prefersReduced ? styles.drawLineVisible : ""].join(" ");

  return (
    <div
      ref={ref}
      className={[lineClass, className].join(" ")}
      style={{
        ...style,
        transitionDelay: prefersReduced ? "0s" : `${delay}s`,
      }}
      aria-hidden="true"
    />
  );
}
