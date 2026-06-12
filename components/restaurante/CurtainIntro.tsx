"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./brasa.module.css";

export function CurtainIntro() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    // Only show the curtain once per browser session
    const seen = sessionStorage.getItem("brasa-intro");
    if (!seen) {
      sessionStorage.setItem("brasa-intro", "1");
      setShow(true);
    }
  }, [prefersReduced]);

  if (!show) return null;

  return (
    <>
      <motion.div
        className={styles.curtainLeft}
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ duration: 1.0, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.curtainRight}
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ duration: 1.0, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
      />
    </>
  );
}
