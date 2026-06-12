import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { AuroraText } from "@/components/magicui/aurora-text";
import { DemoCard } from "@/components/DemoCard";

const demos = [
  {
    href: "/hotel",
    brand: "Casa Marea",
    niche: "Hotelería & Resorts",
    line: "Reserva directa con calendario de estadía",
    imgId: "photo-1582719478250-c89cae4dc85b",
    n: "01",
  },
  {
    href: "/vina",
    brand: "Viña Alieris",
    niche: "Enoturismo Premium",
    line: "Tours y catas con agenda online",
    imgId: "photo-1506377247377-2a5b3b417ebb",
    n: "02",
  },
  {
    href: "/clinica",
    brand: "Clínica Lumé",
    niche: "Medicina Estética",
    line: "Agenda de citas por tratamiento",
    imgId: "photo-1570172619644-dfd03ed5d881",
    n: "03",
  },
  {
    href: "/restaurante",
    brand: "Brasa",
    niche: "Alta Cocina",
    line: "Reserva de mesa fecha, hora y salón",
    imgId: "photo-1414235077428-338989a2e8c0",
    n: "04",
  },
  {
    href: "/inmobiliaria",
    brand: "Mirador",
    niche: "Inmobiliaria de Lujo",
    line: "Agendamiento de visitas guiadas",
    imgId: "photo-1545324418-cc1a3fa10c00",
    n: "05",
  },
  {
    href: "/sushi",
    brand: "Nami",
    niche: "Sushi · Omakase",
    line: "Menú multiidioma con panel de administración",
    imgId: "photo-1579871494447-9811cf80d66c",
    n: "06",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-[#f4f1ea]">
      {/* Atmósfera */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.10),transparent_60%)] blur-3xl" />

      {/* HERO */}
      <section className="grain relative mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center px-6 pt-32 sm:px-10 sm:pt-24">
        <header className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-7 sm:px-10">
          <span className="text-lg font-semibold tracking-[0.3em]">STRIMO</span>
          <span className="hidden text-xs uppercase tracking-[0.25em] opacity-50 sm:block">
            Estudio de Diseño Web · Chile
          </span>
        </header>

        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#c9a86a]">
            Vitrina de demostraciones
          </p>
          <h1 className="font-display max-w-4xl text-[clamp(2.8rem,8.5vw,7rem)] font-light leading-[0.95] text-balance">
            Sitios que se sienten como una{" "}
            <span className="whitespace-nowrap">
              <AuroraText colors={["#c9a86a", "#e8c98a", "#a9824e", "#d8b87a"]}>marca</AuroraText>,
            </span>{" "}
            no como una plantilla.
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg/relaxed opacity-70">
            Diseñamos experiencias web cinematográficas para negocios donde la primera impresión
            decide la venta. Cinco demos funcionales (con reserva y agenda reales) para que veas el
            estándar antes de hablar.
          </p>
        </Reveal>

        <div className="mt-12 flex items-center gap-3 text-xs uppercase tracking-[0.25em] opacity-50">
          <span className="h-px w-10 bg-current" /> Desliza para ver los cinco mundos
        </div>
      </section>

      {/* GRID DE DEMOS */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-10">
        <div className="grid gap-5 md:grid-cols-2">
          {demos.map((d, i) => (
            <Reveal
              as="div"
              key={d.href}
              delay={i * 0.06}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <DemoCard
                href={d.href}
                brand={d.brand}
                niche={d.niche}
                line={d.line}
                imgId={d.imgId}
                n={d.n}
                wide={i === 0}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CIERRE */}
      <footer className="border-t border-white/10 px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight text-balance">
              ¿Tu marca merece una experiencia así?
            </p>
            <p className="mt-3 max-w-md text-pretty opacity-65">
              Cada demo se construye a medida del rubro, sus puntos de dolor y su cliente ideal.
            </p>
          </div>
          <a
            href="mailto:hola@strimo.cl"
            className="rounded-full bg-[#c9a86a] px-8 py-4 text-sm font-medium tracking-wide text-[#0b0b0d] transition hover:opacity-90"
          >
            Conversemos tu proyecto
          </a>
        </div>
        <p className="mx-auto mt-12 max-w-6xl text-xs uppercase tracking-[0.2em] opacity-40">
          © {new Date().getFullYear()} STRIMO · Demostraciones con contenido ficticio
        </p>
      </footer>
    </main>
  );
}
