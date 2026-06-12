"use client";

import { useRef, useCallback } from "react";
import { useReducedMotion } from "motion/react";
import styles from "./brasa.module.css";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function MagneticButton({ href, children, className = "", style }: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (prefersReduced || !btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.28;
      const dy = (e.clientY - cy) * 0.28;
      btnRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    [prefersReduced],
  );

  const handleMouseLeave = useCallback(() => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = "translate(0px, 0px)";
  }, []);

  return (
    <a
      ref={btnRef}
      href={href}
      className={[styles.magneticBtn, className].join(" ")}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </a>
  );
}
