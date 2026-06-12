import { Syne, Hanken_Grotesk } from "next/font/google";
import { InmobiliariaContent } from "@/components/inmobiliaria/InmobiliariaContent";

/* ── Fuentes ─────────────────────────────────────────────────── */
const display = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export default function InmobiliariaPage() {
  return (
    <InmobiliariaContent
      displayVar={display.variable}
      bodyVar={body.variable}
    />
  );
}
