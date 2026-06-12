"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useInView } from "motion/react";
import { MiradorWizard } from "./MiradorWizard";
import { BorderBeam } from "@/components/magicui/border-beam";
import { DatasheetHero } from "./DatasheetHero";
import { IndexNav, IndexNavMobile } from "./IndexNav";
import { MetricGridSwiss } from "./MetricGridSwiss";
import { FloorPlanTable } from "./FloorPlanTable";
import { AmenityIndex } from "./AmenityIndex";
import { LocationPlan } from "./LocationPlan";
import { ConstructionTimeline } from "./ConstructionTimeline";
import { ConstructionStory } from "./ConstructionStory";
import { CursorGlow } from "./CursorGlow";
import { DrawLine } from "./DrawLine";

const SPECS = [
  { spec: "Porcelanato italiano 60×120", zona: "Pisos principales" },
  { spec: "Madera de roble natural", zona: "Dormitorios" },
  { spec: "Artefactos Porcelanosa", zona: "Baños y cocina" },
  { spec: "Iluminación Luz & Co.", zona: "Diseño de luz" },
];

/* Decoración reutilizable — línea latón + dot grid 3×3 */
function ScrollDeco({ inView }: { inView: boolean }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute left-6 top-0 w-px origin-top hidden lg:block"
        style={{ background: "var(--accent, #9a7339)", height: 40 }}
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-6 top-8 hidden lg:grid gap-1.5"
        style={{ gridTemplateColumns: "repeat(3, 4px)" }}
        aria-hidden
      >
        {Array.from({ length: 9 }).map((_, j) => (
          <motion.span
            key={j}
            className="block h-1 w-1 rounded-full"
            style={{ background: "rgba(0,0,0,0.15)" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: j * 0.045 + 0.25, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
    </>
  );
}

interface Props {
  displayVar: string;
  bodyVar: string;
}

export function InmobiliariaContent({ displayVar, bodyVar }: Props) {
  const theme = {
    "--bg": "#ffffff",
    "--fg": "#0f0f0d",
    "--accent": "#9a7339",
    "--cwp-accent": "154,115,57",
  } as CSSProperties;

  const terminacionesRef = useRef<HTMLElement>(null);
  const terminacionesInView = useInView(terminacionesRef, { once: true, margin: "-10% 0px" });
  const agendarRef = useRef<HTMLElement>(null);
  const agendarInView = useInView(agendarRef, { once: true, margin: "-10% 0px" });

  function scrollToAgendar() {
    setTimeout(() => {
      document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <div
      className={`${displayVar} ${bodyVar} relative min-h-screen`}
      style={{
        ...theme,
        background: "var(--bg)",
        color: "var(--fg)",
        fontFamily: "var(--font-body), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* Spotlight latón — sigue el cursor por toda la página */}
      <CursorGlow />

      {/* Apertura cinematográfica — la historia de la obra (oscuro, full-bleed) */}
      <ConstructionStory />

      {/* Mobile nav bar */}
      <div className="sticky top-0 z-30 lg:hidden" style={{ background: "var(--bg)", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
        <IndexNavMobile />
      </div>

      {/* Desktop layout: índice lateral izq + contenido */}
      <div className="lg:grid lg:grid-cols-[200px_1fr]">
        {/* Índice lateral — solo desktop */}
        <aside
          className="hidden lg:block px-8 pt-32 relative"
          style={{ borderRight: "1px solid rgba(0,0,0,0.1)" }}
        >
          <IndexNav />
        </aside>

        {/* Contenido principal */}
        <main>
          <DatasheetHero onAgendarClick={scrollToAgendar} />
          <MetricGridSwiss />
          <FloorPlanTable onAgendarClick={scrollToAgendar} />
          <AmenityIndex />
          <LocationPlan />
          <ConstructionTimeline />

          {/* Terminaciones */}
          <section
            ref={terminacionesRef}
            style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
            className="relative mx-auto max-w-7xl px-6 py-20 sm:px-8"
          >
            <ScrollDeco inView={terminacionesInView} />

            <motion.p
              className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-8"
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={terminacionesInView ? { opacity: 0.45, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Terminaciones
            </motion.p>

            <DrawLine
              className="h-px w-full mb-8"
              style={{ background: "rgba(0,0,0,0.1)" }}
            />

            {/* Celdas con stagger — los bordes "aparecen" de izquierda a derecha */}
            <div
              className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4"
              style={{ border: "1px solid rgba(0,0,0,0.1)" }}
            >
              {SPECS.map((t, i) => (
                <motion.div
                  key={t.zona}
                  className="p-6"
                  style={{ borderRight: i < 3 ? "1px solid rgba(0,0,0,0.1)" : "none" }}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  animate={terminacionesInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ delay: i * 0.09 + 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[0.58rem] uppercase tracking-[0.22em] opacity-35 mb-2">
                    {t.zona}
                  </p>
                  <p className="text-sm leading-snug opacity-70">{t.spec}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Agendar visita */}
          <section
            id="agendar"
            ref={agendarRef}
            style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
            className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32"
          >
            <ScrollDeco inView={agendarInView} />

            {/* Encabezado editorial animado */}
            <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <motion.p
                  className="text-[0.62rem] uppercase tracking-[0.3em] opacity-45 mb-4"
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={agendarInView ? { opacity: 0.45, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  06 · Agendar visita
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  animate={agendarInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: "var(--font-display), ui-sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(2rem, 4vw, 3.2rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Sala de ventas
                  <br />· Lo Barnechea
                </motion.h2>
              </div>

              <motion.div
                className="lg:max-w-sm lg:text-right"
                initial={{ opacity: 0, y: 16 }}
                animate={agendarInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <p
                  className="text-pretty leading-relaxed opacity-60 mb-6"
                  style={{ fontSize: "0.9rem" }}
                >
                  Sala de ventas abierta de lunes a sábado, 10–19 h. También ofrecemos
                  videollamada con ejecutivo comercial disponible 7 días a la semana.
                </p>
                <div
                  className="space-y-2 text-[0.7rem]"
                  style={{ fontFamily: "monospace", letterSpacing: "0.04em", opacity: 0.45 }}
                >
                  <p>Av. La Dehesa 1445, of. 301, Lo Barnechea</p>
                  <p>ventas@miradorlobarnechea.cl</p>
                  <p>+56 2 2987 6543</p>
                </div>
              </motion.div>
            </div>

            {/* Separador editorial */}
            <DrawLine
              className="h-px w-full mt-12 mb-12 sm:mt-16 sm:mb-16"
              style={{ background: "rgba(0,0,0,0.1)" }}
            />

            {/* Wizard paso a paso — ancho completo de contenedor */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 28 }}
              animate={agendarInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{ border: "1px solid rgba(0,0,0,0.1)", background: "#fafafa", color: "var(--fg)" }}
                className="relative overflow-hidden rounded-sm"
              >
                <BorderBeam size={6} duration={14} colorFrom="#0f0f0d" colorTo="#9a7339" borderWidth={1} />
                <div
                  className="px-8 py-4 text-[0.62rem] uppercase tracking-[0.25em] opacity-45"
                  style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
                >
                  Agendar visita · Sala de ventas · MIRADOR Lo Barnechea
                </div>
                <MiradorWizard />
              </div>
            </motion.div>
          </section>

          {/* Footer */}
          <footer
            style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
            className="px-6 py-12 sm:px-8"
          >
            <div className="mx-auto max-w-7xl grid gap-6 sm:grid-cols-3 sm:items-end">
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-display), ui-sans-serif",
                    fontWeight: 800,
                    fontSize: "1.25rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  MIRADOR
                </p>
                <p className="mt-1 text-sm opacity-40">Lo Barnechea · Santiago · Chile</p>
              </div>
              <div className="text-[0.6rem] opacity-30 leading-relaxed">
                <p>Imágenes referenciales · Precios en UF a la fecha de publicación</p>
                <p>Proyecto en construcción · Sujeto a disponibilidad</p>
              </div>
              <p className="text-xs opacity-25 sm:text-right">Demo por STRIMO</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
