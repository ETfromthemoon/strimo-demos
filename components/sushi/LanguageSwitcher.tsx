"use client";

import { useLang } from "./LangProvider";
import type { Lang } from "@/lib/sushiStorage";

const LANGS: { code: Lang; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
  { code: "ja", label: "日本語" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div
      className="flex items-center gap-0.5 rounded-full p-0.5"
      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
      role="group"
      aria-label="Cambiar idioma / Change language"
    >
      {LANGS.map(({ code, label }) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            aria-label={`Idioma: ${label}`}
            className="relative rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors"
            style={{
              background: isActive ? "rgba(212,168,67,0.18)" : "transparent",
              color: isActive ? "#d4a843" : "rgba(240,237,230,0.5)",
              border: isActive ? "1px solid rgba(212,168,67,0.35)" : "1px solid transparent",
              fontFamily: "var(--font-body)",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
