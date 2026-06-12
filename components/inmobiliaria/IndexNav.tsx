"use client";

import { useEffect, useState } from "react";
import styles from "./mirador.module.css";

interface NavItem {
  id: string;
  label: string;
  num: string;
}

const NAV_ITEMS: NavItem[] = [
  { num: "00", id: "proyecto", label: "Proyecto" },
  { num: "01", id: "metricas", label: "Métricas" },
  { num: "02", id: "tipologias", label: "Tipologías" },
  { num: "03", id: "amenities", label: "Amenities" },
  { num: "04", id: "ubicacion", label: "Ubicación" },
  { num: "05", id: "avance", label: "Avance de obra" },
  { num: "06", id: "agendar", label: "Agendar visita" },
];

export function IndexNav() {
  const [activeId, setActiveId] = useState<string>("proyecto");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <nav
      className={styles.indexNav}
      aria-label="Índice de secciones"
    >
      {/* Línea vertical decorativa */}
      <div
        className="absolute left-[1.05rem] top-0 bottom-0 w-px"
        style={{ background: "rgba(26,25,22,0.1)" }}
        aria-hidden="true"
      />
      <div className="relative pl-6">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(item.id)}
            className={[
              styles.indexItem,
              activeId === item.id ? styles.indexItemActive : "",
            ].join(" ")}
            aria-current={activeId === item.id ? "location" : undefined}
          >
            <span className={styles.indexNumber}>{item.num}</span>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

/* Mobile horizontal scroll-spy bar */
export function IndexNavMobile() {
  const [activeId, setActiveId] = useState<string>("proyecto");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      className="flex overflow-x-auto no-scrollbar gap-1 px-4 py-3"
      style={{ borderBottom: "1px solid rgba(26,25,22,0.1)" }}
      aria-label="Índice de secciones"
    >
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => scrollTo(item.id)}
          className="shrink-0 rounded-full px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] transition"
          style={{
            color: activeId === item.id ? "var(--accent)" : "inherit",
            opacity: activeId === item.id ? 1 : 0.38,
            border: `1px solid ${activeId === item.id ? "var(--accent)" : "transparent"}`,
          }}
        >
          {item.num} {item.label}
        </button>
      ))}
    </nav>
  );
}
