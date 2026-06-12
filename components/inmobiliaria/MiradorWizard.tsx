"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronLeft, Loader2 } from "lucide-react";
import { Calendar } from "@/components/booking/Calendar";
import styles from "./inmobiliaria.module.css";

/* ─── Data ─────────────────────────────────────────────── */

const TOTAL_STEPS = 3;

const TIPOLOGIAS = [
  { value: "2d", label: "2D / 2B · 78 m²", hint: "desde UF 6.900" },
  { value: "3d", label: "3D / 3B · 112 m²", hint: "desde UF 9.800" },
  { value: "ph", label: "Penthouse · 180 m²", hint: "desde UF 18.500" },
];

const MODALIDADES = [
  {
    value: "presencial",
    label: "Visita presencial",
    hint: "Sala de ventas · Lo Barnechea",
  },
  {
    value: "video",
    label: "Videollamada",
    hint: "Con ejecutivo · 7 días a la semana",
  },
];

const SLOTS = ["10:00", "11:00", "12:00", "16:00", "17:00", "18:00"];

/* ─── Helpers ───────────────────────────────────────────── */

function makeCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `MR-${s}`;
}

const DAYNAMES = [
  "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado",
];
const MONTHS_SHORT = [
  "ene", "feb", "mar", "abr", "may", "jun",
  "jul", "ago", "sep", "oct", "nov", "dic",
];

function prettyDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return `${DAYNAMES[dt.getDay()]} ${d} ${MONTHS_SHORT[m - 1]}`;
}

/* ─── Animation variants ────────────────────────────────── */

const slideVariants = {
  initial: (d: number) => ({ x: d * 72, opacity: 0, filter: "blur(10px)" }),
  animate: { x: 0, opacity: 1, filter: "blur(0px)" },
  exit: (d: number) => ({ x: d * -72, opacity: 0, filter: "blur(10px)" }),
};

/* ─── Sub-components ────────────────────────────────────── */

function Watermark({ label }: { label: string }) {
  return (
    <div
      className="pointer-events-none absolute right-6 top-0 select-none leading-none"
      style={{
        fontSize: "clamp(7rem, 13vw, 12rem)",
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        color: "rgba(154,115,57,0.055)",
        userSelect: "none",
      }}
      aria-hidden
    >
      {label}
    </div>
  );
}

type SelectCardProps = {
  label: string;
  hint: string;
  isActive: boolean;
  onClick: () => void;
};

function SelectCard({ label, hint, isActive, onClick }: SelectCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col gap-1.5 rounded-sm border p-5 text-left transition duration-200"
      style={{
        borderColor: isActive ? "#0f0f0d" : "rgba(0,0,0,0.11)",
        background: isActive ? "#0f0f0d" : "transparent",
        color: isActive ? "#ffffff" : "inherit",
      }}
    >
      <span className="text-sm font-semibold leading-snug">{label}</span>
      <span
        className="text-xs leading-relaxed"
        style={{ opacity: isActive ? 0.58 : 0.4 }}
      >
        {hint}
      </span>
    </button>
  );
}

/* ─── Main component ────────────────────────────────────── */

export function MiradorWizard() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // form values
  const [tipologia, setTipologia] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [date, setDate] = useState<string | undefined>(undefined);
  const [horario, setHorario] = useState("");

  // submit state
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [code, setCode] = useState<string | undefined>(undefined);

  function goTo(nextStep: number) {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  }

  const canAdvance =
    step === 0
      ? tipologia !== "" && modalidad !== ""
      : step === 1
      ? date !== undefined && horario !== ""
      : false;

  function submit() {
    setStatus("loading");
    window.setTimeout(() => {
      setCode(makeCode());
      setStatus("done");
    }, 900);
  }

  function reset() {
    setDirection(1);
    setStep(0);
    setTipologia("");
    setModalidad("");
    setDate(undefined);
    setHorario("");
    setStatus("idle");
    setCode(undefined);
  }

  const tipologiaLabel =
    TIPOLOGIAS.find((t) => t.value === tipologia)?.label ?? "—";
  const modalidadLabel =
    MODALIDADES.find((m) => m.value === modalidad)?.label ?? "—";

  /* ── Confirmation screen ── */
  if (status === "done" && code) {
    return (
      <motion.div
        className="px-6 py-12 text-center sm:px-8 sm:py-16"
        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="mx-auto grid size-14 place-items-center rounded-full"
          style={{ background: "#0f0f0d", color: "#ffffff" }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Check className="size-6" strokeWidth={2.5} />
        </motion.div>

        <h3
          className="mt-6 text-2xl"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Visita confirmada
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-pretty text-sm opacity-55">
          Un ejecutivo te confirmará por correo y WhatsApp. Recibirás la
          ubicación exacta de la sala de ventas.
        </p>

        <div className="mx-auto mt-6 w-fit rounded-sm border border-current/15 px-6 py-4">
          <p className="text-[0.68rem] uppercase tracking-[0.25em] opacity-35">
            Código de visita
          </p>
          <p
            className="mt-1 text-2xl tracking-[0.2em]"
            style={{ fontFamily: "monospace" }}
          >
            {code}
          </p>
        </div>

        <dl
          className="mx-auto mt-6 max-w-xs overflow-hidden rounded-sm text-sm"
          style={{ border: "1px solid rgba(0,0,0,0.1)" }}
        >
          {[
            { label: "Tipología", value: tipologiaLabel },
            { label: "Modalidad", value: modalidadLabel },
            { label: "Día", value: date ? prettyDate(date) : "—" },
            { label: "Horario", value: horario || "—" },
          ].map((r, i) => (
            <div
              key={r.label}
              className="flex items-center justify-between px-5 py-3"
              style={{
                borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.08)" : "none",
              }}
            >
              <dt className="opacity-40">{r.label}</dt>
              <dd className="font-medium">{r.value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={reset}
          className="mt-8 text-xs underline underline-offset-4 opacity-40 transition hover:opacity-80"
        >
          Agendar otra visita
        </button>
      </motion.div>
    );
  }

  /* ── Wizard ── */
  return (
    <div className="relative overflow-hidden">
      {/* ── Progress bar ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "rgba(0,0,0,0.06)" }}
      >
        <motion.div
          className="h-full w-full"
          style={{ background: "#9a7339", transformOrigin: "left" }}
          animate={{ scaleX: (step + 1) / TOTAL_STEPS }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* ── Step indicator row ── */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2 sm:px-8">
        <button
          type="button"
          onClick={() => step > 0 && goTo(step - 1)}
          disabled={step === 0}
          aria-label="Volver"
          className="grid size-8 place-items-center rounded-full border border-current/15 transition hover:bg-current/5 disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p className="text-[0.58rem] uppercase tracking-[0.3em] opacity-30">
          Paso {step + 1} de {TOTAL_STEPS}
        </p>
        <div className="size-8" aria-hidden />
      </div>

      {/* ── Animated slides ── */}
      <div className="relative min-h-[350px] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          {/* Step 0 — Preferencias */}
          {step === 0 && (
            <motion.div
              key="s0"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="px-6 pb-4 sm:px-8"
            >
              <Watermark label="01" />

              <p className="text-[0.6rem] uppercase tracking-[0.3em] opacity-35 mb-2">
                Preferencias
              </p>
              <h3
                className="mb-7"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                ¿Qué tipología te interesa?
              </h3>

              <div className="grid gap-3 sm:grid-cols-3 mb-8">
                {TIPOLOGIAS.map((t) => (
                  <SelectCard
                    key={t.value}
                    label={t.label}
                    hint={t.hint}
                    isActive={tipologia === t.value}
                    onClick={() => setTipologia(t.value)}
                  />
                ))}
              </div>

              <p className="text-[0.6rem] uppercase tracking-[0.3em] opacity-35 mb-3">
                Modalidad de visita
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {MODALIDADES.map((m) => (
                  <SelectCard
                    key={m.value}
                    label={m.label}
                    hint={m.hint}
                    isActive={modalidad === m.value}
                    onClick={() => setModalidad(m.value)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 1 — Cuándo */}
          {step === 1 && (
            <motion.div
              key="s1"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="px-6 pb-4 sm:px-8"
            >
              <Watermark label="02" />

              <p className="text-[0.6rem] uppercase tracking-[0.3em] opacity-35 mb-2">
                Cuándo
              </p>
              <h3
                className="mb-7"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                ¿Cuándo quieres visitarnos?
              </h3>

              <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
                {/* Constrain calendar width so cells don't become oversized */}
                <div className="w-full max-w-[280px]">
                  <Calendar
                    mode="single"
                    date={date}
                    onPick={(d) => setDate(d)}
                    accentClass="bg-[#0f0f0d] text-white"
                  />
                </div>

                <div className="flex-1">
                  <p className="text-[0.6rem] uppercase tracking-[0.25em] opacity-35 mb-4">
                    Horario disponible
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {SLOTS.map((slot, i) => {
                      const blocked = i % 5 === 3;
                      const active = slot === horario;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={blocked}
                          onClick={() => setHorario(slot)}
                          className="rounded-sm border py-3 text-sm transition duration-150"
                          style={{
                            borderColor: active
                              ? "#0f0f0d"
                              : blocked
                              ? "rgba(0,0,0,0.06)"
                              : "rgba(0,0,0,0.12)",
                            background: active ? "#0f0f0d" : "transparent",
                            color: active
                              ? "#ffffff"
                              : blocked
                              ? "rgba(0,0,0,0.2)"
                              : "inherit",
                            textDecoration: blocked ? "line-through" : "none",
                            cursor: blocked ? "not-allowed" : "pointer",
                          }}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2 — Confirmar */}
          {step === 2 && (
            <motion.div
              key="s2"
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="px-6 pb-4 sm:px-8"
            >
              <Watermark label="03" />

              <p className="text-[0.6rem] uppercase tracking-[0.3em] opacity-35 mb-2">
                Confirmar
              </p>
              <h3
                className="mb-7"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Tu visita MIRADOR
              </h3>

              <dl
                className="mb-8 overflow-hidden rounded-sm"
                style={{ border: "1px solid rgba(0,0,0,0.1)" }}
              >
                {[
                  { label: "Tipología", value: tipologiaLabel },
                  { label: "Modalidad", value: modalidadLabel },
                  { label: "Día", value: date ? prettyDate(date) : "—" },
                  { label: "Horario", value: horario || "—" },
                ].map((r, i) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between px-6 py-4 text-sm"
                    style={{
                      borderBottom:
                        i < 3 ? "1px solid rgba(0,0,0,0.08)" : "none",
                    }}
                  >
                    <dt className="text-[0.62rem] uppercase tracking-[0.14em] opacity-40">
                      {r.label}
                    </dt>
                    <dd className="font-medium">{r.value}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={submit}
                disabled={status === "loading"}
                className={`${styles.btnHairline} flex w-full items-center justify-center gap-2 py-4 text-[0.68rem] uppercase tracking-[0.2em] disabled:opacity-50`}
              >
                {status === "loading" && (
                  <Loader2 className="size-4 animate-spin" />
                )}
                {status === "loading" ? "Procesando…" : "Confirmar visita"}
              </button>
              <p className="mt-3 text-center text-[0.6rem] uppercase tracking-[0.15em] opacity-30">
                Demostración · sin cargos reales
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Advance button (steps 0 & 1) ── */}
      {step < 2 && (
        <div className="px-6 pb-6 flex justify-end sm:px-8 sm:pb-8">
          <button
            type="button"
            onClick={() => goTo(step + 1)}
            disabled={!canAdvance}
            className={`${styles.btnHairline} px-8 py-3 text-[0.68rem] uppercase tracking-[0.2em] disabled:pointer-events-none disabled:opacity-25`}
          >
            Continuar →
          </button>
        </div>
      )}
    </div>
  );
}
