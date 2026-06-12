"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];
const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

function iso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Disponibilidad simulada determinista: ~1 de cada 6 días no disponible. */
function isUnavailable(d: Date): boolean {
  const n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
  return n % 6 === 0;
}

export interface CalendarProps {
  mode: "single" | "range";
  date?: string;
  dateEnd?: string;
  onPick: (date: string, dateEnd?: string) => void;
  /** Clase de color para el día seleccionado (bg + text). */
  accentClass?: string;
}

export function Calendar({ mode, date, dateEnd, onPick, accentClass = "bg-white text-black" }: CalendarProps) {
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const grid = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const startOffset = (first.getDay() + 6) % 7; // lunes = 0
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(view.getFullYear(), view.getMonth(), day));
    }
    return cells;
  }, [view]);

  const canGoPrev =
    view.getFullYear() > today.getFullYear() ||
    (view.getFullYear() === today.getFullYear() && view.getMonth() > today.getMonth());

  function handlePick(d: Date) {
    const value = iso(d);
    if (mode === "single") {
      onPick(value);
      return;
    }
    // range: si no hay inicio o ya hay rango completo, reiniciar
    if (!date || (date && dateEnd)) {
      onPick(value, undefined);
      return;
    }
    // hay inicio, fijar fin
    if (value <= date) {
      onPick(value, undefined);
    } else {
      onPick(date, value);
    }
  }

  function cellState(d: Date) {
    const value = iso(d);
    const past = d < today;
    const blocked = past || isUnavailable(d);
    const isStart = value === date;
    const isEnd = value === dateEnd;
    const inRange = mode === "range" && date && dateEnd && value > date && value < dateEnd;
    return { blocked, isStart, isEnd, inRange, value };
  }

  return (
    <div className="select-none">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="Mes anterior"
          disabled={!canGoPrev}
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          className="grid size-9 place-items-center rounded-full border border-current/15 transition hover:bg-current/10 disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p className="font-display text-lg tracking-wide">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </p>
        <button
          type="button"
          aria-label="Mes siguiente"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          className="grid size-9 place-items-center rounded-full border border-current/15 transition hover:bg-current/10"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center text-[0.7rem] uppercase tracking-[0.2em] opacity-50">
        {WEEKDAYS.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {grid.map((d, i) => {
          if (!d) return <span key={i} />;
          const { blocked, isStart, isEnd, inRange, value } = cellState(d);
          const selected = isStart || isEnd;
          return (
            <button
              key={value}
              type="button"
              disabled={blocked}
              onClick={() => handlePick(d)}
              className={cn(
                "relative aspect-square rounded-full text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-current/40",
                blocked && "cursor-not-allowed opacity-25 line-through",
                !blocked && !selected && !inRange && "hover:bg-current/10",
                inRange && "bg-current/12",
                selected && cn(accentClass, "font-medium shadow-lg"),
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
