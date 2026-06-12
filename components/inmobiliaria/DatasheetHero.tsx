"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./inmobiliaria.module.css";

const img = (id: string, w = 900, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

interface DatasheetHeroProps {
  onAgendarClick: () => void;
}

export function DatasheetHero({ onAgendarClick }: DatasheetHeroProps) {
  return (
    <header
      id="proyecto"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
      style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
    >
      {/* Top thin-bar */}
      <nav
        className="flex items-center justify-between px-6 py-5 sm:px-8"
        style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
      >
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-[0.6rem] uppercase tracking-[0.28em] opacity-35 transition hover:opacity-70"
            aria-label="Volver a STRIMO"
          >
            ← Strimo
          </Link>
          <span
            style={{
              fontFamily: "var(--font-display), ui-sans-serif",
              fontWeight: 800,
              fontSize: "1.15rem",
              letterSpacing: "-0.01em",
            }}
          >
            MIRADOR
          </span>
        </div>
        <button
          type="button"
          onClick={onAgendarClick}
          className={`${styles.btnHairline} hidden rounded-full px-5 py-2 text-[0.65rem] uppercase tracking-[0.22em] sm:block`}
        >
          Agendar visita
        </button>
      </nav>

      {/* Datasheet grid */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-8">
        {/* Nombre del proyecto — celda grande */}
        <div style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }} className="pb-8 mb-8">
          <p className="text-[0.6rem] uppercase tracking-[0.42em] opacity-40 mb-4">
            Proyecto residencial · Lo Barnechea · Santiago
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display), ui-sans-serif",
              fontWeight: 800,
              fontSize: "clamp(3rem, 10vw, 9rem)",
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
            }}
          >
            MIRADOR
          </h1>
          {/* Coordenadas — detalle editorial */}
          <p
            className="mt-4 text-[0.58rem] opacity-30"
            style={{ fontFamily: "monospace", letterSpacing: "0.08em" }}
          >
            33°18&apos;21&quot;S · 70°31&apos;45&quot;O · 1.040 m s.n.m.
          </p>
        </div>

        {/* Grid de celdas de datos */}
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4"
          style={{ border: "1px solid rgba(0,0,0,0.1)" }}
        >
          {[
            { label: "Precio desde", value: "UF 6.900" },
            { label: "Superficie útil", value: "78–180 m²" },
            { label: "Unidades", value: "48" },
            { label: "Entrega", value: "2026" },
          ].map((item, i) => (
            <div
              key={item.label}
              className="p-6"
              style={{
                borderRight: i < 3 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              <p className="text-[0.58rem] uppercase tracking-[0.28em] opacity-40 mb-2">
                {item.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-display), ui-sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                  color: "var(--accent)",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Imagen contenida en celda — render técnico */}
        <div
          className="mt-0 grid gap-0 lg:grid-cols-[1fr_380px]"
          style={{ border: "1px solid rgba(0,0,0,0.1)", borderTop: "none" }}
        >
          <div className="p-6 flex flex-col justify-center">
            <p className="text-[0.62rem] uppercase tracking-[0.3em] opacity-40 mb-4">
              Arquitectura
            </p>
            <p className="text-pretty leading-relaxed opacity-65" style={{ maxWidth: "42ch", fontSize: "0.95rem" }}>
              Doce pisos de hormigón visto y vidrio de alto rendimiento. Fachada
              ventilada con panel de aluminio anodizado. Concebido para desaparecer
              en el entorno cordillerano y maximizar las vistas al poniente.
            </p>
            <div className="mt-6 flex gap-4">
              <span className="text-[0.58rem] uppercase tracking-[0.2em] opacity-40">
                Aprobación D.O.M.
              </span>
              <span className="text-[0.58rem] uppercase tracking-[0.2em] opacity-40">
                Permiso de Edificación N° 1.482
              </span>
            </div>
          </div>
          <div
            className="relative min-h-[240px] overflow-hidden"
            style={{ borderLeft: "1px solid rgba(0,0,0,0.1)" }}
          >
            <Image
              src={img("photo-1545324418-cc1a3fa10c00", 760)}
              alt="Render fachada Mirador – vista cordillera"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{ background: "rgba(242,240,234,0.12)" }}
            />
            {/* Glass caption — panel cinematográfico sobre la imagen */}
            <div
              className={`${styles.glassPanel} absolute bottom-0 left-0 right-0 px-5 py-4`}
              style={{ borderTop: "1px solid rgba(202,162,74,0.3)" }}
            >
              <p
                className="text-[0.57rem] uppercase tracking-[0.22em]"
                style={{ color: "rgba(242,240,234,0.65)" }}
              >
                Hormigón visto · Vidrio alto rendimiento · Aluminio anodizado
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
