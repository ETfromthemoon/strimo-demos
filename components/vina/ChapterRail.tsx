"use client";

import { useRef, useEffect, type ReactNode } from "react";
import {
  useScroll,
  useTransform,
  motion,
  useReducedMotion,
} from "motion/react";

type Props = {
  children: ReactNode;
  panelCount: number;
  onActiveChapter: (idx: number) => void;
  onProgress: (p: number) => void;
};

/**
 * ChapterRail: Sticky container that translates children horizontally
 * as the user scrolls vertically. Degrades to vertical layout with
 * prefers-reduced-motion or on mobile (width < 768px).
 *
 * The outer wrapper needs enough height to contain the scroll range:
 * height = 100svh * panelCount (provided via inline style from parent).
 */
export function ChapterRail({ children, panelCount, onActiveChapter, onProgress }: Props) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track progress for the nav bar
  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      onProgress(v);
      const idx = Math.min(
        panelCount - 1,
        Math.floor(v * panelCount)
      );
      onActiveChapter(idx);
    });
  }, [scrollYProgress, panelCount, onActiveChapter, onProgress]);

  // Translate: move the rail left as scrollY increases
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(panelCount - 1) * 100}%`]
  );

  // If reduced motion or SSR, render vertically
  if (shouldReduceMotion) {
    return (
      <div ref={containerRef} className="w-full">
        <div ref={railRef} className="flex w-full flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    /*
     * Outer: takes up the scroll space (height set by parent).
     * Inner sticky: remains in viewport while outer scrolls past.
     */
    <div
      ref={containerRef}
      style={{ height: `${panelCount * 100}svh` }}
      className="relative"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div
          ref={railRef}
          style={{ x }}
          className="flex h-full"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/**
 * ChapterPanel: A single horizontal chapter panel.
 * Width = 100vw, height = 100svh.
 */
export function ChapterPanel({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative flex h-[100svh] w-[100vw] shrink-0 flex-col overflow-hidden"
      aria-label={id}
    >
      {children}
    </section>
  );
}
