"use client";

import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, Check, CalendarDays, Loader2 } from "lucide-react";
import { Calendar } from "./Calendar";
import type { BookingConfig, BookingControl } from "./types";
import { cn } from "@/lib/utils";

const DAYNAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MONTHS = [
  "ene", "feb", "mar", "abr", "may", "jun",
  "jul", "ago", "sep", "oct", "nov", "dic",
];

function pretty(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${DAYNAMES[date.getDay()]} ${d} ${MONTHS[m - 1]}`;
}

function makeCode(prefix: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${s}`;
}

export interface ReservationWidgetProps {
  config: BookingConfig;
  /** Clases del día/CTA seleccionados, p. ej. "bg-amber-300 text-stone-950". */
  accentClass?: string;
  /** Clase de color sólido del botón principal. */
  buttonClass?: string;
  className?: string;
}

export function ReservationWidget({
  config,
  accentClass = "bg-white text-black",
  buttonClass = "bg-white text-black",
  className,
}: ReservationWidgetProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const initialValues = useMemo(() => {
    const v: Record<string, string | number> = {};
    for (const c of config.controls) {
      if (c.kind === "counter") v[c.id] = c.defaultValue ?? c.min ?? 1;
      if (c.kind === "select") v[c.id] = c.options?.[0]?.value ?? "";
      if (c.kind === "timeslot") v[c.id] = "";
    }
    return v;
  }, [config]);

  const [date, setDate] = useState<string>();
  const [dateEnd, setDateEnd] = useState<string>();
  const [values, setValues] = useState<Record<string, string | number>>(initialValues);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [code, setCode] = useState<string>();

  function setControl(id: string, value: string | number) {
    setValues((prev) => ({ ...prev, [id]: value }));
    setError(undefined);
  }

  function validate(): string | undefined {
    if (!date) return "Selecciona una fecha para continuar.";
    if (config.dateMode === "range" && !dateEnd) return "Selecciona la fecha de salida.";
    for (const c of config.controls) {
      if (c.kind === "timeslot" && !values[c.id]) return `Elige un horario en "${c.label}".`;
    }
    return undefined;
  }

  function submit() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setStatus("loading");
    setError(undefined);
    window.setTimeout(() => {
      setCode(makeCode(config.codePrefix));
      setStatus("done");
    }, 850);
  }

  function reset() {
    setDate(undefined);
    setDateEnd(undefined);
    setValues(initialValues);
    setStatus("idle");
    setCode(undefined);
  }

  if (!mounted) {
    return (
      <div className={cn("grid min-h-[420px] place-items-center rounded-3xl border border-current/10", className)}>
        <Loader2 className="size-6 animate-spin opacity-40" />
      </div>
    );
  }

  if (status === "done" && code) {
    return (
      <div className={cn("rounded-3xl border border-current/10 p-8 text-center sm:p-12", className)}>
        <div className={cn("mx-auto grid size-16 place-items-center rounded-full", accentClass)}>
          <Check className="size-7" strokeWidth={2.5} />
        </div>
        <h3 className="font-display mt-6 text-2xl">{config.confirmationNoun} confirmada</h3>
        <p className="mx-auto mt-2 max-w-sm text-pretty text-sm opacity-70">{config.confirmationNote}</p>
        <div className="mx-auto mt-6 w-fit rounded-2xl border border-current/15 px-6 py-4">
          <p className="text-[0.7rem] uppercase tracking-[0.25em] opacity-50">Código</p>
          <p className="font-display mt-1 text-2xl tracking-[0.2em]">{code}</p>
        </div>
        <dl className="mx-auto mt-6 grid max-w-sm gap-2 text-sm">
          <div className="flex justify-between border-b border-current/10 pb-2">
            <dt className="opacity-60">{config.dateLabel}</dt>
            <dd className="font-medium">
              {pretty(date!)}
              {dateEnd ? ` → ${pretty(dateEnd)}` : ""}
            </dd>
          </div>
          {config.controls.map((c) => (
            <div key={c.id} className="flex justify-between border-b border-current/10 pb-2">
              <dt className="opacity-60">{c.label}</dt>
              <dd className="font-medium">{labelFor(c, values[c.id])}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={reset}
          className="mt-8 text-sm underline underline-offset-4 opacity-70 transition hover:opacity-100"
        >
          Hacer otra {config.confirmationNoun.toLowerCase()}
        </button>
      </div>
    );
  }

  return (
    <div className={cn("grid gap-8 rounded-3xl border border-current/10 p-6 sm:p-8 lg:grid-cols-[1.05fr_1fr]", className)}>
      <div>
        <div className="mb-4 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.25em] opacity-50">
          <CalendarDays className="size-3.5" /> {config.dateLabel}
        </div>
        <Calendar
          mode={config.dateMode}
          date={date}
          dateEnd={dateEnd}
          onPick={(d, e) => {
            setDate(d);
            setDateEnd(e);
            setError(undefined);
          }}
          accentClass={accentClass}
        />
      </div>

      <div className="flex flex-col gap-6">
        {config.controls.map((c) => (
          <Control key={c.id} control={c} value={values[c.id]} onChange={(v) => setControl(c.id, v)} accentClass={accentClass} />
        ))}

        <div className="mt-auto">
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
          <button
            type="button"
            onClick={submit}
            disabled={status === "loading"}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium tracking-wide transition hover:opacity-90 active:scale-[0.99] disabled:opacity-70",
              buttonClass,
            )}
          >
            {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : null}
            {status === "loading" ? "Procesando…" : config.submitLabel}
          </button>
          <p className="mt-3 text-center text-xs opacity-45">
            Demostración · disponibilidad simulada, sin cargos reales
          </p>
        </div>
      </div>
    </div>
  );
}

function labelFor(c: BookingControl, value: string | number): string {
  if (c.kind === "select") {
    const opt = c.options?.find((o) => o.value === value);
    return opt?.label ?? String(value);
  }
  if (c.kind === "counter") {
    const n = Number(value);
    const unit = n === 1 ? c.unitSingular : c.unitPlural;
    return unit ? `${n} ${unit}` : String(n);
  }
  return value ? String(value) : "—";
}

interface ControlProps {
  control: BookingControl;
  value: string | number;
  onChange: (v: string | number) => void;
  accentClass: string;
}

function Control({ control, value, onChange, accentClass }: ControlProps) {
  const label = (
    <label className="mb-3 block text-[0.7rem] uppercase tracking-[0.25em] opacity-50">{control.label}</label>
  );

  if (control.kind === "counter") {
    const n = Number(value);
    const min = control.min ?? 1;
    const max = control.max ?? 99;
    return (
      <div>
        {label}
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-current/15 px-4 py-3">
          <span className="flex min-w-0 items-baseline gap-1.5 text-lg">
            <span className="shrink-0">{n}</span>
            <span className="truncate text-sm opacity-60">{n === 1 ? control.unitSingular : control.unitPlural}</span>
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Restar"
              onClick={() => onChange(Math.max(min, n - 1))}
              disabled={n <= min}
              className="grid size-9 place-items-center rounded-full border border-current/20 transition hover:bg-current/10 disabled:opacity-30"
            >
              <Minus className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Sumar"
              onClick={() => onChange(Math.min(max, n + 1))}
              disabled={n >= max}
              className="grid size-9 place-items-center rounded-full border border-current/20 transition hover:bg-current/10 disabled:opacity-30"
            >
              <Plus className="size-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (control.kind === "select") {
    return (
      <div>
        {label}
        <div className="grid gap-2">
          {control.options?.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => onChange(o.value)}
                className={cn(
                  "flex flex-col gap-0.5 rounded-2xl border px-4 py-3 text-left transition",
                  active ? cn(accentClass, "border-transparent") : "border-current/15 hover:bg-current/5",
                )}
              >
                <span className="text-sm font-medium leading-snug">{o.label}</span>
                {o.hint && <span className={cn("text-xs leading-none", active ? "opacity-70" : "opacity-45")}>{o.hint}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // timeslot
  return (
    <div>
      {label}
      <div className="flex flex-wrap gap-2">
        {control.slots?.map((slot, i) => {
          const blocked = i % 5 === 3; // disponibilidad simulada
          const active = slot === value;
          return (
            <button
              key={slot}
              type="button"
              disabled={blocked}
              onClick={() => onChange(slot)}
              className={cn(
                "rounded-xl border px-2 py-2.5 text-sm transition",
                blocked && "cursor-not-allowed opacity-25 line-through",
                !blocked && active && cn(accentClass, "border-transparent font-medium"),
                !blocked && !active && "border-current/15 hover:bg-current/5",
              )}
            >
              {slot}
            </button>
          );
        })}
      </div>
    </div>
  );
}
