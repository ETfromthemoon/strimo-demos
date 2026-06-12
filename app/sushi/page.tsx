import type { CSSProperties } from "react";
import { Noto_Serif_JP, Space_Grotesk } from "next/font/google";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import type { BookingConfig } from "@/components/booking/types";
import { LangProvider } from "@/components/sushi/LangProvider";
import { CursorGlow } from "@/components/sushi/CursorGlow";
import { SushiHero } from "@/components/sushi/SushiHero";
import { SignatureShowcase } from "@/components/sushi/SignatureShowcase";
import { CenitalImmersion } from "@/components/sushi/CenitalImmersion";
import { MenuNavigator } from "@/components/sushi/MenuNavigator";
import { ChefPhilosophy } from "@/components/sushi/ChefPhilosophy";
import { SushiGallery } from "@/components/sushi/SushiGallery";
import sushiStyles from "@/components/sushi/sushi.module.css";

/* ── Fuentes ────────────────────────────────────────────────────── */
const display = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-display",
});
const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
});

/* ── Tema ───────────────────────────────────────────────────────── */
const theme = {
  "--bg":           "#08090c",
  "--fg":           "#f0ede6",
  "--accent":       "#d4a843",
  "--surface":      "#111318",
  "--surface-mid":  "#1c2028",
  "--red":          "#c23b2e",
  "--gold":         "#d4a843",
} as CSSProperties;

/* ── Booking config ─────────────────────────────────────────────── */
const booking: BookingConfig = {
  dateMode: "single",
  dateLabel: "Fecha",
  controls: [
    {
      id: "comensales",
      kind: "counter",
      label: "Comensales",
      min: 1,
      max: 10,
      defaultValue: 2,
      unitSingular: "comensal",
      unitPlural: "comensales",
    },
    {
      id: "horario",
      kind: "timeslot",
      label: "Hora",
      slots: ["19:00", "19:30", "20:00", "20:30", "21:00"],
    },
    {
      id: "experiencia",
      kind: "select",
      label: "Experiencia",
      options: [
        { value: "omakase", label: "Omakase clásico",    hint: "8 tiempos" },
        { value: "barra",   label: "Barra sake",          hint: "Maridaje incluido" },
        { value: "privado", label: "Salón privado",       hint: "Mín. 6 personas" },
      ],
    },
  ],
  submitLabel: "Confirmar reserva",
  confirmationNoun: "Reserva",
  codePrefix: "NM",
  confirmationNote:
    "Confirmamos tu mesa al instante. Avísanos cambios con al menos 4 h de anticipación.",
};

/* ── Page ───────────────────────────────────────────────────────── */
export default function NamiSushiPage() {
  return (
    <div
      className={`${display.variable} ${bodyFont.variable}`}
      style={{ ...theme, background: "#08090c", color: "#f0ede6" }}
    >
      <LangProvider>
        {/* Spotlight global que sigue el cursor (desktop) */}
        <CursorGlow />

        {/* Hero cenital cinematográfico */}
        <SushiHero />

        {/* Showcase de piezas insignia (overlap editorial + parallax) */}
        <SignatureShowcase />

        {/* Inmersión cenital — zoom dolly cinemático por scroll */}
        <CenitalImmersion />

        {/* Menú navegable por categorías */}
        <MenuNavigator />

        {/* Sección del chef (overlap + vidrio) */}
        <ChefPhilosophy />

        {/* Galería escalonada con parallax */}
        <SushiGallery />

        {/* Reserva */}
        <section
          id="reservar"
          aria-label="Reservar mesa Nami"
          className="relative overflow-hidden py-24 sm:py-32"
          style={{ background: "#0d0f14" }}
        >
          {/* Grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              backgroundSize: "200px 200px",
            }}
            aria-hidden
          />
          {/* Ambient glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(212,168,67,0.08), transparent 70%)",
              filter: "blur(60px)",
            }}
            aria-hidden
          />

          <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-start">
              {/* Left: copy */}
              <div>
                <p
                  className="mb-4 text-xs uppercase tracking-[0.35em]"
                  style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
                >
                  Experiencia completa
                </p>
                <h2
                  className="mb-5 leading-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.8rem, 4vw, 3rem)",
                    color: "#f0ede6",
                    fontWeight: 300,
                  }}
                >
                  Reserva tu mesa
                </h2>
                <p
                  className="text-sm leading-relaxed max-w-sm"
                  style={{ color: "rgba(240,237,230,0.6)", fontFamily: "var(--font-body)" }}
                >
                  Omakase para hasta 10 comensales. Menú de temporada. Ingredientes del Pacífico.
                </p>

                {/* Data strip */}
                <div
                  className="mt-10 grid grid-cols-2 gap-px"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {[
                    ["Horario",  "19:00 – 22:00"],
                    ["Dirección","Alonso de Córdova 3500, Las Condes"],
                    ["Reservas", "+56 9 8800 0000"],
                    ["Vestimenta","Smart casual"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1 pt-5 pr-4">
                      <span
                        className="text-[0.6rem] uppercase tracking-[0.2em]"
                        style={{ color: "rgba(240,237,230,0.35)", fontFamily: "var(--font-body)" }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-sm"
                        style={{ color: "rgba(240,237,230,0.75)", fontFamily: "var(--font-body)" }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: booking widget en panel de vidrio */}
              <div className={`${sushiStyles.glassPanel} ${sushiStyles.glassSheen} relative rounded-2xl overflow-hidden`}>
                <ReservationWidget config={booking} />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="px-6 py-14 sm:px-10"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "#08090c" }}
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-lg tracking-[0.12em]"
                style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 300 }}
              >
                Nami
              </p>
              <p
                className="mt-1 text-xs uppercase tracking-[0.22em]"
                style={{ color: "rgba(240,237,230,0.4)", fontFamily: "var(--font-body)" }}
              >
                Sushi · Omakase · Santiago
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 text-right">
              <a
                href="/sushi/admin"
                className="text-xs uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
                style={{ color: "rgba(240,237,230,0.3)", fontFamily: "var(--font-body)" }}
              >
                Admin
              </a>
              <p
                className="text-xs uppercase tracking-[0.2em]"
                style={{ color: "rgba(240,237,230,0.2)", fontFamily: "var(--font-body)" }}
              >
                Demo ficticio · Diseñado por{" "}
                <a href="/" className="hover:opacity-70 transition-opacity">
                  STRIMO
                </a>
              </p>
            </div>
          </div>
        </footer>
      </LangProvider>
    </div>
  );
}
