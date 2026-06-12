"use client";

import Link from "next/link";

type Chapter = {
  num: string;
  label: string;
  id: string;
};

const CHAPTERS: Chapter[] = [
  { num: "00", label: "Origen", id: "cap-origen" },
  { num: "01", label: "El Valle", id: "cap-valle" },
  { num: "02", label: "Vendimia", id: "cap-vendimia" },
  { num: "03", label: "Experiencias", id: "cap-experiencias" },
  { num: "04", label: "Cifras", id: "cap-cifras" },
  { num: "05", label: "Reservar", id: "cap-reservar" },
];

type Props = {
  activeChapter: number;
  progress: number;
};

export function ChapterIndex({ activeChapter, progress }: Props) {
  return (
    <nav
      aria-label="Índice de capítulos"
      className="fixed inset-x-0 top-0 z-50"
      style={{
        backdropFilter: "blur(20px) saturate(160%)",
        background: "rgba(42,15,20,0.88)",
        borderBottom: "1px solid rgba(232,224,210,0.12)",
      }}
    >
      {/* Reading progress bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] transition-all duration-300"
        style={{
          width: `${progress * 100}%`,
          background: "#b8893f",
        }}
        role="progressbar"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso de lectura"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        {/* Brand + STRIMO */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-[0.6rem] uppercase tracking-[0.2em] opacity-40 transition hover:opacity-80"
            style={{ color: "#e8e0d2", fontFamily: "var(--font-body)" }}
          >
            ← STRIMO
          </Link>
          <span
            className="hidden h-3 w-px opacity-20 sm:block"
            style={{ background: "#e8e0d2" }}
            aria-hidden
          />
          <span
            className="font-display text-lg tracking-wider"
            style={{
              fontFamily: "var(--font-display)",
              color: "#e8e0d2",
            }}
          >
            Viña Alieris
          </span>
        </div>

        {/* Chapter index — hidden on mobile */}
        <ol className="hidden items-center gap-1 sm:flex" aria-label="Capítulos">
          {CHAPTERS.map((ch, i) => {
            const isActive = i === activeChapter;
            return (
              <li key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.18em] transition-all"
                  style={{
                    color: isActive ? "#b8893f" : "#e8e0d2",
                    opacity: isActive ? 1 : 0.55,
                    background: isActive ? "rgba(184,137,63,0.12)" : "transparent",
                    fontFamily: "var(--font-body)",
                  }}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className="opacity-50">{ch.num}</span>
                  {ch.label}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
