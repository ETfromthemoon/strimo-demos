"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/sushiStorage";

// ── Traducciones estáticas ────────────────────────────────────────────────────

type T3 = { es: string; en: string; ja: string };
type Translations = Record<string, T3>;

const T: Translations = {
  // Nav
  "nav.back": { es: "← STRIMO", en: "← STRIMO", ja: "← STRIMO" },
  "nav.brand": { es: "Nami", en: "Nami", ja: "波" },
  "nav.tagline": { es: "Sushi Bar", en: "Sushi Bar", ja: "寿司バー" },
  "nav.menu": { es: "Menú", en: "Menu", ja: "メニュー" },
  "nav.about": { es: "Nosotros", en: "About", ja: "について" },
  "nav.reserve": { es: "Reservar", en: "Reserve", ja: "予約" },
  "nav.admin": { es: "Admin", en: "Admin", ja: "管理" },

  // Hero
  "hero.kicker": { es: "Sushi Bar · Santiago", en: "Sushi Bar · Santiago", ja: "寿司バー · サンティアゴ" },
  "hero.title1": { es: "El océano", en: "The ocean", ja: "一皿に宿る" },
  "hero.title2": { es: "en cada pieza.", en: "in every piece.", ja: "海の記憶。" },
  "hero.sub": {
    es: "Omakase contemporáneo. Ingredientes del Pacífico, técnica japonesa, perspectiva chilena.",
    en: "Contemporary omakase. Pacific ingredients, Japanese technique, Chilean perspective.",
    ja: "現代的なおまかせ。太平洋の食材、日本の技法、チリの視点。",
  },
  "hero.cta_menu": { es: "Ver menú", en: "See menu", ja: "メニューを見る" },
  "hero.cta_reserve": { es: "Reservar mesa", en: "Reserve a table", ja: "席を予約する" },

  // Menu section
  "menu.kicker": { es: "Temporada actual", en: "Current season", ja: "現在のシーズン" },
  "menu.title": { es: "Nuestro menú", en: "Our menu", ja: "メニュー" },
  "menu.empty": {
    es: "Sin platos en esta categoría por ahora.",
    en: "No items in this category yet.",
    ja: "この種類のメニューはまだありません。",
  },
  "menu.unavailable": { es: "No disponible", en: "Not available", ja: "現在なし" },

  // Categories
  "cat.nigiri": { es: "Nigiri", en: "Nigiri", ja: "握り" },
  "cat.maki": { es: "Maki", en: "Maki", ja: "巻き" },
  "cat.rolls": { es: "Rolls especiales", en: "Special Rolls", ja: "スペシャルロール" },
  "cat.postres": { es: "Postres", en: "Desserts", ja: "デザート" },
  "cat.bebidas": { es: "Bebidas", en: "Drinks", ja: "ドリンク" },

  // Badges
  "badge.nuevo": { es: "Nuevo", en: "New", ja: "新" },
  "badge.popular": { es: "Popular", en: "Popular", ja: "人気" },
  "badge.sin-gluten": { es: "Sin gluten", en: "Gluten-free", ja: "グルテンフリー" },
  "badge.vegano": { es: "Vegano", en: "Vegan", ja: "ビーガン" },
  "badge.picante": { es: "Picante", en: "Spicy", ja: "辛口" },

  // Inmersión cenital (scroll cinemático)
  "immersion.kicker": { es: "El instante", en: "The moment", ja: "一瞬" },
  "immersion.line1": { es: "Cada pieza", en: "Every piece", ja: "一皿は" },
  "immersion.line2": { es: "es un fragmento", en: "is a fragment", ja: "太平洋の" },
  "immersion.line3": { es: "del Pacífico.", en: "of the Pacific.", ja: "ひとかけら。" },
  "immersion.detail": {
    es: "Omakase · ocho tiempos · una sola noche",
    en: "Omakase · eight courses · one night",
    ja: "おまかせ · 八品 · 一夜限り",
  },

  // Signature showcase (estilo Alinea)
  "showcase.kicker": { es: "Piezas insignia", en: "Signature pieces", ja: "シグネチャー" },
  "showcase.title": {
    es: "Tres gestos\nque nos definen.",
    en: "Three gestures\nthat define us.",
    ja: "私たちを定義する\n三つの一皿。",
  },
  "showcase.p1.name": { es: "Roll Nami", en: "Nami Roll", ja: "波ロール" },
  "showcase.p1.statement": {
    es: "Camarón tempura y salmón ahumado bajo un velo de ponzu cítrico. La ola que da nombre a la casa.",
    en: "Shrimp tempura and smoked salmon beneath a veil of citrus ponzu. The wave that names the house.",
    ja: "柑橘ポン酢のヴェールをまとったエビ天と燻製サーモン。店名の由来となる波。",
  },
  "showcase.p1.detail": { es: "Pieza firma · 8 cortes", en: "Signature · 8 cuts", ja: "シグネチャー · 8カット" },
  "showcase.p2.name": { es: "Nigiri Erizo", en: "Uni Nigiri", ja: "ウニ握り" },
  "showcase.p2.statement": {
    es: "Lengua de erizo de Punta Arenas sobre arroz templado. El Pacífico frío, sin intermediarios.",
    en: "Sea urchin tongue from Punta Arenas over warm rice. The cold Pacific, unmediated.",
    ja: "プンタアレナス産ウニを温かいシャリに。ありのままの冷たい太平洋。",
  },
  "showcase.p2.detail": { es: "Temporada · edición limitada", en: "Seasonal · limited", ja: "季節限定" },
  "showcase.p3.name": { es: "Roll Fuego", en: "Fire Roll", ja: "ファイアーロール" },
  "showcase.p3.statement": {
    es: "Atún y jalapeño flameados en mesa con antorcha. Teatro y precisión en un solo bocado.",
    en: "Tuna and jalapeño torched tableside. Theatre and precision in a single bite.",
    ja: "マグロとハラペーニョをテーブルで炙る。一口に宿る演劇と精密。",
  },
  "showcase.p3.detail": { es: "Servicio en mesa · flameado", en: "Tableside · torched", ja: "テーブルサービス · 炙り" },

  // Chef section
  "chef.kicker": { es: "La cocina", en: "The kitchen", ja: "厨房から" },
  "chef.title": {
    es: "Tradición japonesa,\nalma del Pacífico.",
    en: "Japanese tradition,\nPacific soul.",
    ja: "日本の伝統、\n太平洋の魂。",
  },
  "chef.p1": {
    es: "Cada pieza que servimos nace de una conversación entre la pesca del día y la memoria de un oficio milenario. No improvisamos: ensayamos.",
    en: "Every piece we serve is born from a dialogue between the day's catch and the memory of an ancient craft. We don't improvise: we rehearse.",
    ja: "私たちが提供する一皿一皿は、その日の漁獲と千年の技の記憶との対話から生まれます。即興ではなく、反復の中に宿る芸術です。",
  },
  "chef.p2": {
    es: "El chef Hiroshi Yamada, formado en Osaka y Santiago, lleva quince años traduciéndole el mar chileno a la ceremonia japonesa.",
    en: "Chef Hiroshi Yamada, trained in Osaka and Santiago, has spent fifteen years translating the Chilean sea into Japanese ceremony.",
    ja: "大阪とサンティアゴで修行を積んだ山田浩シェフは、15年間チリの海を日本の芸術へと昇華させてきました。",
  },
  "chef.stat1_num": { es: "48", en: "48", ja: "48" },
  "chef.stat1_label": { es: "piezas / servicio", en: "pieces / service", ja: "ピース / サービス" },
  "chef.stat2_num": { es: "12", en: "12", ja: "12" },
  "chef.stat2_label": { es: "productores locales", en: "local producers", ja: "地元生産者" },
  "chef.stat3_num": { es: "15", en: "15", ja: "15" },
  "chef.stat3_label": { es: "años en Santiago", en: "years in Santiago", ja: "サンティアゴでの年数" },

  // Gallery
  "gallery.alt1": { es: "Interior Nami al atardecer", en: "Nami interior at dusk", ja: "夕暮れの店内" },
  "gallery.alt2": { es: "Ingredientes del día", en: "Day's ingredients", ja: "その日の食材" },
  "gallery.alt3": { es: "Barra de sushi en servicio", en: "Sushi bar in service", ja: "営業中の寿司カウンター" },
  "gallery.quote": {
    es: "Donde el Pacífico frío\nse convierte en un instante.",
    en: "Where the cold Pacific\nbecomes a single moment.",
    ja: "太平洋の冷たい水が、\nひとつの瞬間になるところ。",
  },

  // Reserve section
  "reserve.kicker": { es: "Experiencia completa", en: "Full experience", ja: "完全な体験" },
  "reserve.title": { es: "Reserva tu mesa", en: "Reserve your table", ja: "お席のご予約" },
  "reserve.sub": {
    es: "Omakase para hasta 10 comensales. Menú de temporada. Ingredientes del Pacífico.",
    en: "Omakase for up to 10 guests. Seasonal menu. Pacific ingredients.",
    ja: "最大10名様のおまかせ。季節のメニュー。太平洋の食材。",
  },

  // Footer
  "footer.tagline": {
    es: "Sushi · Omakase · Santiago",
    en: "Sushi · Omakase · Santiago",
    ja: "寿司・おまかせ・サンティアゴ",
  },
  "footer.demo": {
    es: "Demo ficticio — contenido de muestra",
    en: "Fictitious demo — sample content",
    ja: "架空のデモ — サンプルコンテンツ",
  },
  "footer.strimo": {
    es: "Diseñado por STRIMO",
    en: "Designed by STRIMO",
    ja: "STRIMOデザイン",
  },
};

// ── Context ───────────────────────────────────────────────────────────────────

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: "es",
  setLang: () => {},
  t: (key) => key,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  const t = (key: string): string => {
    const entry = T[key];
    if (!entry) return key;
    return entry[lang] ?? entry.es ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
