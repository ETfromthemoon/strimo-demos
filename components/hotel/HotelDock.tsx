"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Props = {
  onReserve: () => void;
};

export function HotelDock({ onReserve }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
        scrolled ? "opacity-100" : "opacity-90"
      }`}
    >
      <div
        className="flex items-center gap-1 rounded-full border px-2 py-2"
        style={{
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          background: "rgba(12,15,18,0.72)",
          borderColor: "rgba(201,168,106,0.18)",
          boxShadow:
            "0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(201,168,106,0.1)",
        }}
      >
        {/* STRIMO back link */}
        <Link
          href="/"
          className="hidden rounded-full px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] transition hover:opacity-100 sm:block"
          style={{ color: "rgba(240,236,227,0.42)" }}
        >
          ← STRIMO
        </Link>

        <div
          className="hidden h-4 w-px opacity-20 sm:block"
          style={{ background: "#c9a86a" }}
          aria-hidden
        />

        {/* Brand */}
        <span
          className="px-4 font-display text-base tracking-wide"
          style={{ color: "#f0ece3", fontFamily: "var(--font-display)" }}
        >
          Casa Marea
        </span>

        {/* Anchor links — hidden on mobile */}
        <div className="hidden items-center gap-1 sm:flex">
          {[
            ["#suites", "Suites"],
            ["#la-casa", "La casa"],
            ["#experiencias", "Experiencias"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition hover:opacity-100"
              style={{ color: "rgba(240,236,227,0.5)" }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={onReserve}
          className="ml-1 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition hover:opacity-90 active:scale-95"
          style={{ background: "#c9a86a", color: "#0c0f12" }}
        >
          Reservar
        </button>
      </div>
    </nav>
  );
}
