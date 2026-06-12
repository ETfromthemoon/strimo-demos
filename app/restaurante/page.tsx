import type { CSSProperties } from "react";
import Link from "next/link";
import { Playfair_Display, Jost } from "next/font/google";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import type { BookingConfig } from "@/components/booking/types";
import { CurtainIntro } from "@/components/restaurante/CurtainIntro";
import { MaskedVideoHero, MaskedTitle } from "@/components/restaurante/MaskedVideoHero";
import { MagneticButton } from "@/components/restaurante/MagneticButton";
import { ChefScene } from "@/components/restaurante/ChefScene";
import { PressMarquee } from "@/components/restaurante/PressMarquee";
import { TastingMenuScroll } from "@/components/restaurante/TastingMenuScroll";
import { AmbientGallery } from "@/components/restaurante/AmbientGallery";
import { Particles } from "@/components/magicui/particles";
import { CursorGlow } from "@/components/restaurante/CursorGlow";

/* ── Fuentes ─────────────────────────────────────────────────── */
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
});
const body = Jost({ subsets: ["latin"], variable: "--font-body" });

/* ── Tema ────────────────────────────────────────────────────── */
const theme = {
  "--bg": "#0c0a09",
  "--fg": "#efe7d8",
  "--accent": "#caa24a",
  "--ember": "#7a2e1d",
} as CSSProperties;

/* ── Booking config ──────────────────────────────────────────── */
const booking: BookingConfig = {
  dateMode: "single",
  dateLabel: "Fecha",
  controls: [
    {
      id: "comensales",
      kind: "counter",
      label: "Comensales",
      min: 1,
      max: 12,
      defaultValue: 2,
      unitSingular: "comensal",
      unitPlural: "comensales",
    },
    {
      id: "horario",
      kind: "timeslot",
      label: "Hora",
      slots: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"],
    },
    {
      id: "salon",
      kind: "select",
      label: "Espacio",
      options: [
        { value: "principal", label: "Salón principal" },
        { value: "terraza", label: "Terraza" },
        { value: "barra", label: "Barra del chef", hint: "Menú extendido" },
      ],
    },
  ],
  submitLabel: "Confirmar mesa",
  confirmationNoun: "Reserva",
  codePrefix: "BR",
  confirmationNote:
    "Te enviamos la confirmación al correo. Avísanos cambios con al menos 6 h de anticipación.",
};

/* ── Menú degustación ────────────────────────────────────────── */
const courses = [
  {
    number: "01",
    title: "Snacks de bienvenida",
    desc: "Tártaro de huevo ahumado con caviar de trucha · brioche fermentado · emulsión de cebolla quemada.",
    imgId: "photo-1600891964092-4316c288032e",
  },
  {
    number: "02",
    title: "Mar frío",
    desc: "Erizo de Chiloé, pepino de mar encurtido, leche de tigre de cochayuyo y hoja de hinojo.",
    imgId: "photo-1559339352-11d035aa65de",
  },
  {
    number: "03",
    title: "Raíz",
    desc: "Betarraga asada 24 h, suero de cabra del Valle de Colchagua, aceite de hojas de remolacha.",
    imgId: "photo-1592861956120-e524fc739696",
  },
  {
    number: "04",
    title: "Tierra de fuego",
    desc: "Hongos silvestres salteados en mantequilla negra, caldo de pino, piel de patata crujiente.",
    imgId: "photo-1551218808-94e220e084d2",
  },
  {
    number: "05",
    title: "El cordero",
    desc: "Paleta de cordero patagónico lacada en miel de ulmo, cebollín de temporada, jus de sus huesos.",
    imgId: "photo-1600891964092-4316c288032e",
  },
  {
    number: "06",
    title: "La brasa",
    desc: "Lomo de res angus de Osorno a las brasas de manzano, chimichurri de hierbas silvestres, tuétano.",
    imgId: "photo-1546069901-ba9599a7e63c",
  },
  {
    number: "07",
    title: "Quesos de autor",
    desc: "Selección de tres productores artesanales chilenos, acompañados de fruta de temporada y miel.",
    imgId: "photo-1414235077428-338989a2e8c0",
  },
  {
    number: "08",
    title: "Dulce de ceniza",
    desc: "Helado de leche de oveja, galleta de carbón vegetal, caramelo de merkén y flores de campo.",
    imgId: "photo-1551218808-94e220e084d2",
  },
];

/* ══════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════ */
export default function RestaurantePage() {
  return (
    <div
      className={`${display.variable} ${body.variable} relative min-h-screen`}
      style={{ ...theme, background: "var(--bg)", color: "var(--fg)", fontFamily: "var(--font-body), ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Gold ember cursor spotlight */}
      <CursorGlow />

      {/* Telón de apertura — una sola vez */}
      <CurtainIntro />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <header className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        {/* Crossfade de stills de fuego */}
        <MaskedVideoHero />

        {/* Magic UI — chispas/brasas que ascienden */}
        <Particles
          className="absolute inset-0 z-10"
          quantity={55}
          color="#caa24a"
          size={0.5}
          vy={-0.06}
          staticity={40}
        />

        {/* Logo + STRIMO link — sin nav clásica */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-7 sm:px-10">
          <span
            style={{
              fontFamily: "var(--font-display), ui-serif, Georgia, serif",
              fontSize: "1.6rem",
              letterSpacing: "0.02em",
            }}
          >
            Brasa
          </span>
          <Link
            href="/"
            className="text-[0.65rem] uppercase tracking-[0.28em] opacity-40 transition hover:opacity-80"
            aria-label="Volver a STRIMO"
          >
            ← Strimo
          </Link>
        </div>

        {/* Copy hero */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 sm:pb-32">
          <p className="mb-4 text-[0.65rem] uppercase tracking-[0.45em] text-[var(--accent)]">
            Santiago · Restaurante de autor · Menú degustación
          </p>

          {/* Titular enmascarado */}
          <MaskedTitle />

          <p
            className="mt-6 max-w-[36ch] text-pretty opacity-70"
            style={{ fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            Ocho tiempos construidos sobre las brasas y los productores del sur de Chile.
            Una función cada noche.
          </p>

          {/* CTA magnético */}
          <div className="mt-10">
            <MagneticButton
              href="#reservar"
              className="inline-flex items-center gap-3 rounded-full px-9 py-4 text-sm font-medium tracking-wide"
              style={{
                background: "var(--accent)",
                color: "#0c0a09",
              } as CSSProperties}
            >
              Reservar mesa
            </MagneticButton>
          </div>
        </div>

        {/* CTA magnético fijo abajo-derecha (móvil) */}
        <div className="fixed bottom-6 right-6 z-50 sm:hidden">
          <MagneticButton
            href="#reservar"
            className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-lg"
            style={{ background: "var(--accent)", color: "#0c0a09" } as CSSProperties}
          >
            Reservar
          </MagneticButton>
        </div>
      </header>

      {/* ── CHEF SCENE ────────────────────────────────────────── */}
      <ChefScene />

      {/* ── MARQUEE DE PRENSA ─────────────────────────────────── */}
      <PressMarquee />

      {/* ── MENÚ SCROLLYTELLING ───────────────────────────────── */}
      <TastingMenuScroll courses={courses} />

      {/* ── GALERÍA AMBIENTE ──────────────────────────────────── */}
      <AmbientGallery />

      {/* ── RESERVA — La carta ────────────────────────────────── */}
      <section
        id="reservar"
        className="relative overflow-hidden"
        style={{ background: "#070604" }}
      >
        {/* Fondo: imagen tenue de brasas para que el vidrio se aprecie */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1600&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
            opacity: 0.18,
          }}
        />
        {/* Velo oscuro sobre la imagen para mantener legibilidad */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,6,4,0.55) 0%, rgba(7,6,4,0.45) 50%, rgba(7,6,4,0.7) 100%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
          {/* Encabezado tipo membrete */}
          <div className="mb-12 text-center">
            <p className="text-[0.6rem] uppercase tracking-[0.45em] opacity-40">
              Brasa · Reserva de mesa
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display), ui-serif, Georgia, serif",
                fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
              }}
              className="mt-4 leading-tight"
            >
              El fuego te espera
            </h2>
            <p className="mx-auto mt-5 max-w-[40ch] text-pretty opacity-60" style={{ fontSize: "1rem" }}>
              Reserva directamente, sin intermediarios. Capacidad limitada para
              preservar la experiencia de cada mesa.
            </p>
          </div>

          {/* Widget con glassmorphism */}
          <div
            className="mx-auto max-w-4xl rounded-2xl p-px"
            style={{
              /* Borde sutil dorado semitransparente */
              background:
                "linear-gradient(135deg, rgba(202,162,74,0.35) 0%, rgba(202,162,74,0.08) 50%, rgba(202,162,74,0.22) 100%)",
            }}
          >
            <div
              className="rounded-2xl"
              style={{
                background: "rgba(14, 12, 10, 0.55)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.55), 0 1px 0 rgba(202,162,74,0.12) inset",
              }}
            >
              <ReservationWidget
                config={booking}
                accentClass="bg-[var(--accent)] text-[#0c0a09]"
                buttonClass="bg-[var(--accent)] text-[#0c0a09]"
                className="rounded-2xl border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer
        className="border-t px-6 py-12 sm:px-10"
        style={{ borderColor: "rgba(239,231,216,0.08)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p
              style={{ fontFamily: "var(--font-display), ui-serif, Georgia, serif", fontSize: "1.5rem" }}
            >
              Brasa
            </p>
            <p className="mt-1 text-sm opacity-45">
              Av. Alonso de Córdova 3225, Vitacura · Santiago · Chile
            </p>
            <p className="mt-0.5 text-sm opacity-45">reservas@brasachile.cl · +56 2 2345 6789</p>
          </div>
          <p className="text-xs opacity-35">Demo por STRIMO</p>
        </div>
      </footer>
    </div>
  );
}
