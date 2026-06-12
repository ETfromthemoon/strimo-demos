/** Nami Sushi — menú CRUD con persistencia localStorage. */

const STORAGE_KEY = "nami-menu-items";
const VERSION_KEY = "nami-menu-version";
/** Subir esta versión fuerza re-sembrado del menú (p. ej. al corregir imágenes). */
const SEED_VERSION = "2";

// ── Types ─────────────────────────────────────────────────────────────────────

export type Lang = "es" | "en" | "ja";
export type Category = "nigiri" | "maki" | "rolls" | "postres" | "bebidas";
export type Badge = "nuevo" | "popular" | "sin-gluten" | "vegano" | "picante";

export type LocalizedString = {
  es: string;
  en: string;
  ja: string;
};

export type MenuItem = {
  id: string;
  category: Category;
  name: LocalizedString;
  desc: LocalizedString;
  price: number;
  imgId: string;
  badges: Badge[];
  available: boolean;
};

// ── Datos semilla (12 platos, 3 idiomas) ─────────────────────────────────────

const SEED: MenuItem[] = [
  // NIGIRI
  {
    id: "n1",
    category: "nigiri",
    name: { es: "Nigiri Atún", en: "Tuna Nigiri", ja: "マグロ握り" },
    desc: {
      es: "Atún rojo del Pacífico, arroz con vinagre de arroz artesanal.",
      en: "Pacific bluefin tuna, rice with house rice vinegar.",
      ja: "太平洋産本マグロ、特製米酢のシャリ。",
    },
    price: 4200,
    imgId: "photo-1583623025817-d180a2221d0a",
    badges: ["popular"],
    available: true,
  },
  {
    id: "n2",
    category: "nigiri",
    name: { es: "Nigiri Salmón Premium", en: "Premium Salmon Nigiri", ja: "サーモン握り" },
    desc: {
      es: "Salmón del sur de Chile curado 24 h en sal de Maras y jengibre fresco.",
      en: "Southern Chilean salmon cured 24 h in Maras salt and fresh ginger.",
      ja: "チリ南部産サーモン、マラスの塩と生姜で24時間熟成。",
    },
    price: 3800,
    imgId: "photo-1579871494447-9811cf80d66c",
    badges: ["popular", "nuevo"],
    available: true,
  },
  {
    id: "n3",
    category: "nigiri",
    name: { es: "Nigiri Erizo", en: "Sea Urchin Nigiri", ja: "ウニ握り" },
    desc: {
      es: "Lengua de erizo fresca de Punta Arenas sobre arroz templado.",
      en: "Fresh sea urchin from Punta Arenas on warm sushi rice.",
      ja: "プンタアレナス産ウニを温かいシャリに。",
    },
    price: 5600,
    imgId: "photo-1611143669185-af224c5e3252",
    badges: ["nuevo"],
    available: true,
  },
  // MAKI
  {
    id: "m1",
    category: "maki",
    name: { es: "Maki Pepino", en: "Cucumber Maki", ja: "きゅうり巻き" },
    desc: {
      es: "Pepino japonés, sésamo negro tostado, nori crujiente.",
      en: "Japanese cucumber, toasted black sesame, crispy nori.",
      ja: "和きゅうり、焼き黒ごま、焼き海苔。",
    },
    price: 3200,
    imgId: "photo-1562802378-063ec186a863",
    badges: ["vegano", "sin-gluten"],
    available: true,
  },
  {
    id: "m2",
    category: "maki",
    name: { es: "Maki Salmón Aguacate", en: "Salmon Avocado Maki", ja: "サーモンアボカド巻き" },
    desc: {
      es: "Salmón fresco, palta Hass, tobiko naranja. Un clásico reinventado.",
      en: "Fresh salmon, Hass avocado, orange tobiko. A reinvented classic.",
      ja: "新鮮サーモン、ハスアボカド、オレンジとびこ。",
    },
    price: 3900,
    imgId: "photo-1579871494447-9811cf80d66c",
    badges: ["popular"],
    available: true,
  },
  {
    id: "m3",
    category: "maki",
    name: { es: "Maki Atún Spicy", en: "Spicy Tuna Maki", ja: "スパイシーツナ巻き" },
    desc: {
      es: "Atún, mayonesa sriracha artesanal, cebollín y jengibre encurtido.",
      en: "Tuna, house sriracha mayo, scallion and pickled ginger.",
      ja: "マグロ、特製スリラチャマヨ、小ネギ、酢生姜。",
    },
    price: 4100,
    imgId: "photo-1564489563601-c53cfc451e93",
    badges: ["picante"],
    available: true,
  },
  // ROLLS ESPECIALES
  {
    id: "r1",
    category: "rolls",
    name: { es: "Roll Nami Signature", en: "Nami Signature Roll", ja: "波スペシャルロール" },
    desc: {
      es: "Camarón tempura, aguacate, queso crema. Cubierto con salmón ahumado y ponzu.",
      en: "Shrimp tempura, avocado, cream cheese. Topped with smoked salmon and ponzu.",
      ja: "エビ天ぷら、アボカド、クリームチーズ。スモークサーモンとポン酢がけ。",
    },
    price: 9800,
    imgId: "photo-1607301405390-d831c242f59b",
    badges: ["popular", "nuevo"],
    available: true,
  },
  {
    id: "r2",
    category: "rolls",
    name: { es: "Roll Dragón Verde", en: "Green Dragon Roll", ja: "グリーンドラゴンロール" },
    desc: {
      es: "Anguila a la parrilla, pepino, coronado con aguacate en láminas y salsa unagi.",
      en: "Grilled eel, cucumber, topped with fanned avocado and unagi sauce.",
      ja: "炭火鰻、きゅうり、スライスアボカドとうなぎソース。",
    },
    price: 10400,
    imgId: "photo-1498654896293-37aacf113fd9",
    badges: [],
    available: true,
  },
  {
    id: "r3",
    category: "rolls",
    name: { es: "Roll Fuego", en: "Fire Roll", ja: "ファイアーロール" },
    desc: {
      es: "Atún, jalapeño, salsa crispy. Flameado en mesa con antorcha.",
      en: "Tuna, jalapeño, crispy sauce. Torched tableside.",
      ja: "マグロ、ハラペーニョ、クリスピーソース。バーナーで炙り仕上げ。",
    },
    price: 9200,
    imgId: "photo-1562802378-063ec186a863",
    badges: ["picante", "nuevo"],
    available: true,
  },
  // POSTRES
  {
    id: "p1",
    category: "postres",
    name: { es: "Mochi de Matcha", en: "Matcha Mochi", ja: "抹茶もち" },
    desc: {
      es: "Mochi artesanal de arroz glutinoso con crema de matcha Uji.",
      en: "Handmade glutinous rice mochi with Uji matcha cream.",
      ja: "宇治抹茶クリーム入り手作り餅。",
    },
    price: 3600,
    imgId: "photo-1547592180-85f173990554",
    badges: ["vegano"],
    available: true,
  },
  {
    id: "p2",
    category: "postres",
    name: { es: "Helado Tempura", en: "Tempura Ice Cream", ja: "アイスクリーム天ぷら" },
    desc: {
      es: "Helado de vainilla en masa tempura frita al instante. Contraste de temperatura.",
      en: "Vanilla ice cream in crispy tempura batter, fried to order. Temperature contrast.",
      ja: "バニラアイスを揚げ衣で包んだ温度のコントラスト。",
    },
    price: 4800,
    imgId: "photo-1579871494447-9811cf80d66c",
    badges: ["popular"],
    available: true,
  },
  // BEBIDAS
  {
    id: "b1",
    category: "bebidas",
    name: { es: "Sake Junmai", en: "Junmai Sake", ja: "純米酒" },
    desc: {
      es: "Sake japonés puro de arroz, temperatura ambiente o tibio. Botella 300 ml.",
      en: "Pure rice Japanese sake, room temperature or warm. 300 ml bottle.",
      ja: "純米酒、常温またはぬる燗。300 mlボトル。",
    },
    price: 7400,
    imgId: "photo-1569050467447-ce54b3bbc37d",
    badges: [],
    available: true,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

export function loadItems(): MenuItem[] {
  if (typeof window === "undefined") return SEED;
  try {
    const version = localStorage.getItem(VERSION_KEY);
    const raw = localStorage.getItem(STORAGE_KEY);
    // Sin datos o versión de seed desactualizada → re-sembrar
    if (!raw || version !== SEED_VERSION) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED));
      localStorage.setItem(VERSION_KEY, SEED_VERSION);
      return SEED;
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as MenuItem[]) : SEED;
  } catch {
    return SEED;
  }
}

export function saveItems(items: MenuItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addItem(items: MenuItem[], item: Omit<MenuItem, "id">): MenuItem[] {
  const newItem: MenuItem = { ...item, id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
  return [...items, newItem];
}

export function updateItem(items: MenuItem[], updated: MenuItem): MenuItem[] {
  return items.map((i) => (i.id === updated.id ? updated : i));
}

export function deleteItem(items: MenuItem[], id: string): MenuItem[] {
  return items.filter((i) => i.id !== id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(price);
}
