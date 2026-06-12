import type { CSSProperties } from "react";
import { Noto_Serif_JP, Space_Grotesk } from "next/font/google";
import { AdminPanel } from "@/components/sushi/AdminPanel";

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

const theme = {
  "--bg":      "#08090c",
  "--fg":      "#f0ede6",
  "--accent":  "#d4a843",
  "--surface": "#111318",
  "--gold":    "#d4a843",
} as CSSProperties;

export default function AdminPage() {
  return (
    <div
      className={`${display.variable} ${bodyFont.variable}`}
      style={{ ...theme, background: "#08090c", color: "#f0ede6" }}
    >
      <AdminPanel />
    </div>
  );
}
