"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { clp } from "@/lib/utils";
import type { BookingConfig } from "@/components/booking/types";

import { HotelDock } from "@/components/hotel/HotelDock";
import { CursorGlow } from "@/components/hotel/CursorGlow";
import { EditorialHero } from "@/components/hotel/EditorialHero";
import { HotelManifesto } from "@/components/hotel/HotelManifesto";
import { SuiteStack } from "@/components/hotel/SuiteStack";
import { CoastalImmersion } from "@/components/hotel/CoastalImmersion";
import { AtmosphereDiptych } from "@/components/hotel/AtmosphereDiptych";
import { ExperienceLedger } from "@/components/hotel/ExperienceLedger";
import { BookingCounter } from "@/components/hotel/BookingCounter";
import { useState } from "react";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
});
const body = Jost({ subsets: ["latin"], variable: "--font-body" });

// Dark luxury coastal theme
const theme = {
  "--bg": "#0c0f12",
  "--fg": "#f0ece3",
  "--accent": "#c9a86a",
} as CSSProperties;

const booking: BookingConfig = {
  dateMode: "range",
  dateLabel: "Llegada / Salida",
  controls: [
    {
      id: "huespedes",
      kind: "counter",
      label: "Huéspedes",
      min: 1,
      max: 8,
      defaultValue: 2,
      unitSingular: "huésped",
      unitPlural: "huéspedes",
    },
    {
      id: "habitacion",
      kind: "select",
      label: "Tipo de habitación",
      options: [
        { value: "deluxe", label: "Suite Deluxe Vista Mar", hint: `${clp(320000)} / noche` },
        { value: "garden", label: "Suite Jardín", hint: `${clp(240000)} / noche` },
        { value: "villa", label: "Villa Privada con Piscina", hint: `${clp(580000)} / noche` },
      ],
    },
  ],
  submitLabel: "Confirmar reserva",
  confirmationNoun: "Reserva",
  codePrefix: "STR",
  confirmationNote:
    "Enviamos los detalles a tu correo. Cancelación flexible hasta 48 h antes de la llegada.",
};

export default function HotelDemo() {
  const [, setReserveOpen] = useState(false);

  const scrollToReserve = () => {
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
    setReserveOpen(true);
  };

  return (
    <div
      className={`${display.variable} ${body.variable} relative min-h-screen`}
      style={{ ...theme, background: "#0c0f12", color: "#f0ece3" }}
    >
      {/* Global bronze spotlight — mounts once */}
      <CursorGlow />

      {/* Floating dock navigation */}
      <HotelDock onReserve={scrollToReserve} />

      {/* 1. Hero — full-bleed cinematic with ken-burns + blur-in title */}
      <EditorialHero />

      {/* 2. Suites — overlap showcase with glass panels */}
      <SuiteStack />

      {/* 3. CoastalImmersion — dolly-zoom scroll set-piece */}
      <CoastalImmersion />

      {/* 4. Manifiesto — reveal por capas, drop cap bronce */}
      <HotelManifesto />

      {/* 5. Experiencias — ledger cinemático */}
      <ExperienceLedger />

      {/* 6. Atmósfera — díptico glass + stats NumberTicker */}
      <AtmosphereDiptych />

      {/* 7. Premios / prensa — tira fina oscura */}
      <section
        aria-label="Premios y prensa"
        className="border-y py-7"
        style={{
          background: "#0d1014",
          borderColor: "rgba(201,168,106,0.12)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <p
            className="text-center text-xs uppercase tracking-[0.3em]"
            style={{ color: "rgba(240,236,227,0.32)", fontFamily: "var(--font-body)" }}
          >
            Relais &amp; Châteaux · 4,9 / 5 · "Best Boutique Hotel" Travel + Leisure Chile 2024 ·
            Tatler Hotels 2024
          </p>
        </div>
      </section>

      {/* 8. Mostrador de reserva */}
      <BookingCounter config={booking} />

      {/* 9. Footer */}
      <footer
        className="border-t px-6 py-12 sm:px-10"
        style={{
          background: "#0c0f12",
          borderColor: "rgba(201,168,106,0.1)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p
              className="font-display text-2xl"
              style={{ fontFamily: "var(--font-display)", color: "#f0ece3" }}
            >
              Casa Marea
            </p>
            <p
              className="mt-1 text-sm"
              style={{ color: "rgba(240,236,227,0.4)" }}
            >
              Camino Costero s/n, Zapallar · Chile
            </p>
            <p
              className="mt-0.5 text-xs"
              style={{ color: "rgba(240,236,227,0.22)", fontFamily: "var(--font-body)" }}
            >
              Contenido ficticio · demo por STRIMO
            </p>
          </div>
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.22em] transition hover:opacity-80"
            style={{ color: "rgba(240,236,227,0.35)" }}
          >
            ← STRIMO
          </Link>
        </div>
      </footer>
    </div>
  );
}
