"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "./LangProvider";
import { MenuCard } from "./MenuCard";
import { loadItems } from "@/lib/sushiStorage";
import type { Category, MenuItem } from "@/lib/sushiStorage";
import styles from "./sushi.module.css";

const CATEGORIES: Category[] = ["nigiri", "maki", "rolls", "postres", "bebidas"];
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ── Skeleton para loading ─────────────────────────────────────────────────────
function CardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden" aria-hidden>
      <div
        className={`aspect-[4/3] rounded-t-2xl ${styles.shimmer}`}
        style={{ background: "rgba(255,255,255,0.05)" }}
      />
      <div
        className="flex flex-col gap-3 p-4"
        style={{
          background: "rgba(28,32,40,0.9)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderTop: "none",
          borderRadius: "0 0 1rem 1rem",
        }}
      >
        <div className={`h-3 w-1/3 rounded-full ${styles.shimmer}`} />
        <div className={`h-5 w-2/3 rounded-full ${styles.shimmer}`} />
        <div className={`h-3 w-full rounded-full ${styles.shimmer}`} />
        <div className={`h-3 w-4/5 rounded-full ${styles.shimmer}`} />
        <div className={`mt-2 h-px w-full`} style={{ background: "rgba(255,255,255,0.07)" }} />
        <div className={`h-5 w-1/4 rounded-full ${styles.shimmer}`} />
      </div>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────
function EmptyCategory({ message }: { message: string }) {
  return (
    <motion.div
      className="col-span-full flex flex-col items-center gap-4 py-20"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full"
        style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.15)" }}
      >
        <span style={{ fontSize: "1.6rem" }} aria-hidden>
          波
        </span>
      </div>
      <p
        className="text-sm text-center max-w-xs"
        style={{ color: "rgba(240,237,230,0.45)", fontFamily: "var(--font-body)" }}
      >
        {message}
      </p>
    </motion.div>
  );
}

export function MenuNavigator() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion() ?? false;

  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [active, setActive] = useState<Category>("nigiri");

  // Cargar desde localStorage en cliente
  useEffect(() => {
    setItems(loadItems());
    setIsLoading(false);
  }, []);

  // Recargar si localStorage cambia (admin panel abierto en otra pestaña)
  useEffect(() => {
    const handler = () => setItems(loadItems());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const filtered = items.filter((i) => i.category === active);

  return (
    <section
      id="menu"
      aria-label={t("menu.title")}
      className="py-20 sm:py-28"
      style={{ background: "#08090c" }}
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">

        {/* Header */}
        <div className="mb-12">
          <motion.p
            className="mb-3 text-xs uppercase tracking-[0.35em]"
            style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            {t("menu.kicker")}
          </motion.p>
          <motion.h2
            className="leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#f0ede6",
              fontWeight: 300,
            }}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease, delay: reduced ? 0 : 0.08 }}
          >
            {t("menu.title")}
          </motion.h2>
        </div>

        {/* Category tabs */}
        <div
          className="mb-10 flex flex-wrap gap-0 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="Categorías del menú"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActive(cat)}
                className={`${styles.tabItem} ${isActive ? styles.tabItemActive : ""} px-5 py-3 text-sm whitespace-nowrap transition-opacity`}
                style={{
                  color: isActive ? "#f0ede6" : "rgba(240,237,230,0.4)",
                  fontFamily: "var(--font-body)",
                  fontWeight: isActive ? 500 : 400,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {t(`cat.${cat}`)}
              </button>
            );
          })}
        </div>

        {/* Grid con AnimatePresence para stagger al cambiar categoría */}
        <div role="tabpanel" aria-label={t(`cat.${active}`)}>
          {isLoading ? (
            <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {filtered.length === 0 ? (
                  <EmptyCategory message={t("menu.empty")} />
                ) : (
                  filtered.map((item, i) => (
                    <MenuCard key={item.id} item={item} index={i} lang={lang} />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
