"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Pencil, Trash2, X, Check, AlertTriangle, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import {
  loadItems,
  saveItems,
  addItem,
  updateItem,
  deleteItem,
  formatPrice,
} from "@/lib/sushiStorage";
import type { MenuItem, Category, Badge, LocalizedString } from "@/lib/sushiStorage";
import styles from "./sushi.module.css";

const ADMIN_PIN = "2025";
const SESSION_KEY = "nami-admin";
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "nigiri", label: "Nigiri" },
  { value: "maki", label: "Maki" },
  { value: "rolls", label: "Rolls especiales" },
  { value: "postres", label: "Postres" },
  { value: "bebidas", label: "Bebidas" },
];

const ALL_BADGES: { value: Badge; label: string }[] = [
  { value: "nuevo", label: "Nuevo" },
  { value: "popular", label: "Popular" },
  { value: "sin-gluten", label: "Sin gluten" },
  { value: "vegano", label: "Vegano" },
  { value: "picante", label: "Picante" },
];

const img = (id: string, w = 400, q = 75) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

// ── Formulario vacío ──────────────────────────────────────────────────────────
const EMPTY_FORM: Omit<MenuItem, "id"> = {
  category: "nigiri",
  name: { es: "", en: "", ja: "" },
  desc: { es: "", en: "", ja: "" },
  price: 0,
  imgId: "",
  badges: [],
  available: true,
};

// ── PIN Screen ────────────────────────────────────────────────────────────────
function PinScreen({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setError(true);
      setPin("");
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div
      className="flex min-h-[100dvh] flex-col items-center justify-center px-6"
      style={{ background: "#08090c" }}
    >
      <motion.div
        className="flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <div className="text-center">
          <p
            className="mb-2 text-xs uppercase tracking-[0.35em]"
            style={{ color: "rgba(212,168,67,0.8)", fontFamily: "var(--font-body)" }}
          >
            Panel de administración
          </p>
          <h1
            className="text-3xl tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 300 }}
          >
            Nami · Admin
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <label
              htmlFor="pin"
              className="text-xs uppercase tracking-[0.22em]"
              style={{ color: "rgba(240,237,230,0.45)", fontFamily: "var(--font-body)" }}
            >
              PIN de acceso
            </label>
            <input
              id="pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className={styles.pinInput}
              style={{ color: error ? "#c23b2e" : "#f0ede6" }}
              autoFocus
              aria-label="PIN de administración"
              aria-describedby="pin-hint"
            />
            <p
              id="pin-hint"
              className="text-[0.65rem]"
              style={{
                color: error ? "#c23b2e" : "rgba(240,237,230,0.3)",
                fontFamily: "var(--font-body)",
              }}
            >
              {error ? "PIN incorrecto. Inténtalo de nuevo." : "Ingresa el PIN de 4 dígitos"}
            </p>
          </div>

          <button
            type="submit"
            className="rounded-full px-8 py-3 text-sm font-medium tracking-wide transition-opacity hover:opacity-85 active:scale-[0.98]"
            style={{
              background: "#d4a843",
              color: "#08090c",
              fontFamily: "var(--font-body)",
            }}
          >
            Entrar
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// ── Item form (create / edit) ─────────────────────────────────────────────────
type FormProps = {
  initial?: MenuItem;
  onSave: (data: Omit<MenuItem, "id"> | MenuItem) => void;
  onCancel: () => void;
};

function ItemForm({ initial, onSave, onCancel }: FormProps) {
  const [form, setForm] = useState<Omit<MenuItem, "id"> | MenuItem>(
    initial ?? EMPTY_FORM
  );
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const setLocal = (
    field: "name" | "desc",
    lang: keyof LocalizedString,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  const toggleBadge = (badge: Badge) => {
    setForm((prev) => ({
      ...prev,
      badges: prev.badges.includes(badge)
        ? prev.badges.filter((b) => b !== badge)
        : [...prev.badges, badge],
    }));
  };

  const validate = (): boolean => {
    const errs: Partial<Record<string, string>> = {};
    if (!form.name.es.trim()) errs.name_es = "El nombre en español es obligatorio";
    if (!form.imgId.trim()) errs.imgId = "El ID de imagen es obligatorio";
    if (form.price <= 0) errs.price = "El precio debe ser mayor a 0";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSave(form);
  };

  return (
    <motion.div
      className={styles.drawerOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <motion.div
        className="absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto"
        style={{
          background: "#111318",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
        }}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2
              className="text-lg"
              style={{
                fontFamily: "var(--font-display)",
                color: "#f0ede6",
                fontWeight: 300,
              }}
            >
              {initial ? "Editar plato" : "Nuevo plato"}
            </h2>
            <button
              type="button"
              onClick={onCancel}
              className="rounded-full p-1.5 transition-colors hover:bg-white/10"
              style={{ color: "rgba(240,237,230,0.6)" }}
              aria-label="Cerrar formulario"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Category */}
          <Field label="Categoría" id="cat">
            <select
              id="cat"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as Category }))}
              className={styles.formSelect}
              style={{ color: "#f0ede6" }}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value} style={{ background: "#111318" }}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          {/* Nombre ES/EN/JA */}
          <fieldset className="flex flex-col gap-3 border-none p-0 m-0">
            <legend className="mb-1 text-xs uppercase tracking-[0.2em]" style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}>
              Nombre
            </legend>
            {(["es", "en", "ja"] as const).map((lng) => (
              <Field key={lng} label={`Nombre ${lng.toUpperCase()}`} id={`name_${lng}`} error={lng === "es" ? errors.name_es : undefined}>
                <input
                  id={`name_${lng}`}
                  type="text"
                  value={form.name[lng]}
                  onChange={(e) => setLocal("name", lng, e.target.value)}
                  placeholder={lng === "ja" ? "例: マグロ握り" : lng === "en" ? "e.g. Tuna Nigiri" : "Ej: Nigiri Atún"}
                  className={styles.formInput}
                  style={{ color: "#f0ede6" }}
                />
              </Field>
            ))}
          </fieldset>

          {/* Descripción ES/EN/JA */}
          <fieldset className="flex flex-col gap-3 border-none p-0 m-0">
            <legend className="mb-1 text-xs uppercase tracking-[0.2em]" style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}>
              Descripción
            </legend>
            {(["es", "en", "ja"] as const).map((lng) => (
              <Field key={lng} label={`Descripción ${lng.toUpperCase()}`} id={`desc_${lng}`}>
                <textarea
                  id={`desc_${lng}`}
                  rows={2}
                  value={form.desc[lng]}
                  onChange={(e) => setLocal("desc", lng, e.target.value)}
                  placeholder={lng === "es" ? "Descripción del plato..." : ""}
                  className={styles.formInput}
                  style={{ color: "#f0ede6", resize: "vertical" }}
                />
              </Field>
            ))}
            <p
              className="text-[0.65rem]"
              style={{ color: "rgba(240,237,230,0.3)", fontFamily: "var(--font-body)" }}
            >
              Consejo: usa translate.google.com para completar EN y JA si los desconoces.
            </p>
          </fieldset>

          {/* Precio */}
          <Field label="Precio (CLP)" id="price" error={errors.price}>
            <input
              id="price"
              type="number"
              min={0}
              step={100}
              value={form.price || ""}
              onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
              placeholder="4200"
              className={styles.formInput}
              style={{ color: "#f0ede6" }}
            />
          </Field>

          {/* Imagen Unsplash */}
          <Field label="ID imagen Unsplash" id="imgId" error={errors.imgId}>
            <input
              id="imgId"
              type="text"
              value={form.imgId}
              onChange={(e) => setForm((p) => ({ ...p, imgId: e.target.value.trim() }))}
              placeholder="photo-1579871494447-9811cf80d66c"
              className={styles.formInput}
              style={{ color: "#f0ede6" }}
              aria-describedby="imgId-hint"
            />
            <p
              id="imgId-hint"
              className="text-[0.65rem]"
              style={{ color: "rgba(240,237,230,0.3)", fontFamily: "var(--font-body)" }}
            >
              Copia el ID de unsplash.com/photos/… (la parte después del último &ndash;)
            </p>
          </Field>

          {/* Preview imagen */}
          {form.imgId && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src={img(form.imgId)}
                alt="Vista previa"
                fill
                sizes="360px"
                className="object-cover"
              />
            </div>
          )}

          {/* Badges */}
          <fieldset className="flex flex-col gap-2 border-none p-0 m-0">
            <legend className="mb-2 text-xs uppercase tracking-[0.2em]" style={{ color: "rgba(240,237,230,0.5)", fontFamily: "var(--font-body)" }}>
              Etiquetas
            </legend>
            <div className="flex flex-wrap gap-2">
              {ALL_BADGES.map(({ value, label }) => {
                const checked = form.badges.includes(value);
                return (
                  <label
                    key={value}
                    className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors"
                    style={{
                      background: checked ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.05)",
                      border: `1px solid ${checked ? "rgba(212,168,67,0.4)" : "rgba(255,255,255,0.1)"}`,
                      color: checked ? "#d4a843" : "rgba(240,237,230,0.55)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() => toggleBadge(value)}
                    />
                    {label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Disponible */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={form.available}
              onClick={() => setForm((p) => ({ ...p, available: !p.available }))}
              className="relative h-6 w-11 rounded-full transition-colors"
              style={{
                background: form.available ? "#d4a843" : "rgba(255,255,255,0.12)",
              }}
              aria-label={form.available ? "Plato disponible" : "Plato no disponible"}
            >
              <span
                className="absolute top-0.5 h-5 w-5 rounded-full transition-transform"
                style={{
                  background: form.available ? "#08090c" : "rgba(240,237,230,0.6)",
                  transform: form.available ? "translateX(22px)" : "translateX(2px)",
                }}
              />
            </button>
            <span
              className="text-sm"
              style={{ color: "rgba(240,237,230,0.7)", fontFamily: "var(--font-body)" }}
            >
              {form.available ? "Disponible en carta" : "No disponible"}
            </span>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-medium tracking-wide transition-opacity hover:opacity-85 active:scale-[0.98]"
              style={{ background: "#d4a843", color: "#08090c", fontFamily: "var(--font-body)" }}
            >
              <Check size={16} strokeWidth={2} />
              {initial ? "Guardar cambios" : "Crear plato"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-full py-3 text-sm font-medium tracking-wide transition-colors hover:bg-white/10"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(240,237,230,0.6)",
                fontFamily: "var(--font-body)",
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

// ── Field helper ──────────────────────────────────────────────────────────────
function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-[0.18em]"
        style={{ color: "rgba(240,237,230,0.5)", fontFamily: "var(--font-body)" }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          className="flex items-center gap-1 text-[0.68rem]"
          style={{ color: "#c23b2e", fontFamily: "var(--font-body)" }}
          role="alert"
        >
          <AlertTriangle size={11} strokeWidth={1.5} />
          {error}
        </p>
      )}
    </div>
  );
}

// ── Delete confirm ────────────────────────────────────────────────────────────
function DeleteConfirm({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      className={styles.drawerOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <motion.div
        className="fixed bottom-0 left-0 right-0 flex flex-col gap-5 rounded-t-3xl p-6 sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:max-w-sm sm:w-full"
        style={{
          background: "#111318",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.3, ease }}
      >
        <div className="flex flex-col gap-2">
          <h3
            className="text-base"
            style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 400 }}
          >
            Eliminar plato
          </h3>
          <p
            className="text-sm"
            style={{ color: "rgba(240,237,230,0.55)", fontFamily: "var(--font-body)" }}
          >
            ¿Eliminar <strong style={{ color: "#f0ede6" }}>{name}</strong>? Esta acción no se puede deshacer.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full py-3 text-sm font-medium transition-opacity hover:opacity-85"
            style={{ background: "#c23b2e", color: "#f0ede6", fontFamily: "var(--font-body)" }}
          >
            Eliminar
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full py-3 text-sm font-medium"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(240,237,230,0.6)",
              fontFamily: "var(--font-body)",
            }}
          >
            Cancelar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────────
function Dashboard() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formItem, setFormItem] = useState<MenuItem | null | "new">(null);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
  const [filterCat, setFilterCat] = useState<Category | "all">("all");

  useEffect(() => {
    setItems(loadItems());
    setIsLoading(false);
  }, []);

  const persist = useCallback((newItems: MenuItem[]) => {
    setItems(newItems);
    saveItems(newItems);
  }, []);

  const handleSave = (data: Omit<MenuItem, "id"> | MenuItem) => {
    if ("id" in data) {
      persist(updateItem(items, data));
    } else {
      persist(addItem(items, data));
    }
    setFormItem(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    persist(deleteItem(items, deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleToggleAvailable = (item: MenuItem) => {
    persist(updateItem(items, { ...item, available: !item.available }));
  };

  const filtered = filterCat === "all" ? items : items.filter((i) => i.category === filterCat);

  return (
    <div className="min-h-[100dvh]" style={{ background: "#08090c" }}>
      {/* Top bar */}
      <header
        className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 sm:px-10"
        style={{
          background: "rgba(8,9,12,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-4">
          <a
            href="/sushi"
            className="text-xs uppercase tracking-[0.25em] transition-opacity hover:opacity-70"
            style={{ color: "rgba(240,237,230,0.4)", fontFamily: "var(--font-body)" }}
          >
            ← Nami
          </a>
          <span style={{ color: "rgba(255,255,255,0.15)" }}>|</span>
          <h1
            className="text-sm"
            style={{
              fontFamily: "var(--font-display)",
              color: "#f0ede6",
              fontWeight: 300,
              letterSpacing: "0.05em",
            }}
          >
            Panel de administración
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setFormItem("new")}
          className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-85 active:scale-[0.98]"
          style={{ background: "#d4a843", color: "#08090c", fontFamily: "var(--font-body)" }}
        >
          <Plus size={15} strokeWidth={2} />
          Nuevo plato
        </button>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10">

        {/* Filter tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
        >
          {[{ value: "all" as const, label: `Todos (${items.length})` }, ...CATEGORIES.map((c) => ({
            value: c.value as Category | "all",
            label: `${c.label} (${items.filter((i) => i.category === c.value).length})`,
          }))].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilterCat(value)}
              className="rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors"
              style={{
                background: filterCat === value ? "rgba(212,168,67,0.18)" : "rgba(255,255,255,0.05)",
                color: filterCat === value ? "#d4a843" : "rgba(240,237,230,0.5)",
                border: `1px solid ${filterCat === value ? "rgba(212,168,67,0.35)" : "rgba(255,255,255,0.1)"}`,
                fontFamily: "var(--font-body)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {!isLoading && items.length === 0 && (
          <motion.div
            className="flex flex-col items-center gap-5 py-24"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full"
              style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.15)" }}
            >
              <span style={{ fontSize: "2rem" }} aria-hidden>波</span>
            </div>
            <div className="text-center">
              <p
                className="text-base"
                style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 300 }}
              >
                El menú está vacío
              </p>
              <p
                className="mt-2 text-sm"
                style={{ color: "rgba(240,237,230,0.45)", fontFamily: "var(--font-body)" }}
              >
                Agrega el primer plato para comenzar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFormItem("new")}
              className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-85"
              style={{ background: "#d4a843", color: "#08090c", fontFamily: "var(--font-body)" }}
            >
              <Plus size={15} strokeWidth={2} />
              Crear primer plato
            </button>
          </motion.div>
        )}

        {/* Items grid */}
        {!isLoading && filtered.length > 0 && (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                className={styles.adminCard}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease, delay: idx * 0.04 }}
                style={{
                  background: "rgba(17,19,24,0.9)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "1rem",
                  overflow: "hidden",
                }}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/9]">
                  {item.imgId && (
                    <Image
                      src={`https://images.unsplash.com/${item.imgId}?auto=format&fit=crop&w=400&q=70`}
                      alt={item.name.es}
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  )}
                  {/* Unavailable overlay */}
                  {!item.available && (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ background: "rgba(8,9,12,0.55)" }}
                    >
                      <span
                        className="rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.15em]"
                        style={{
                          background: "rgba(255,255,255,0.1)",
                          color: "rgba(240,237,230,0.7)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        No disponible
                      </span>
                    </div>
                  )}
                  {/* Category badge */}
                  <span
                    className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.12em]"
                    style={{
                      background: "rgba(8,9,12,0.72)",
                      backdropFilter: "blur(8px)",
                      color: "#d4a843",
                      border: "1px solid rgba(212,168,67,0.25)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {CATEGORIES.find((c) => c.value === item.category)?.label}
                  </span>
                </div>

                {/* Info */}
                <div className="flex flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="text-sm leading-tight"
                      style={{ fontFamily: "var(--font-display)", color: "#f0ede6", fontWeight: 400 }}
                    >
                      {item.name.es}
                    </h3>
                    <span
                      className="text-sm font-medium shrink-0"
                      style={{ color: "#d4a843", fontFamily: "var(--font-body)" }}
                    >
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: "rgba(240,237,230,0.45)", fontFamily: "var(--font-body)" }}
                  >
                    {item.desc.es}
                  </p>

                  {/* Actions */}
                  <div
                    className="flex items-center gap-2 pt-3"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setFormItem(item)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs transition-colors hover:bg-white/10"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: "rgba(240,237,230,0.7)",
                        fontFamily: "var(--font-body)",
                      }}
                      aria-label={`Editar ${item.name.es}`}
                    >
                      <Pencil size={13} strokeWidth={1.5} />
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleAvailable(item)}
                      className="flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs transition-colors hover:bg-white/10"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: item.available ? "#48a064" : "rgba(240,237,230,0.4)",
                      }}
                      aria-label={item.available ? `Marcar ${item.name.es} como no disponible` : `Marcar ${item.name.es} como disponible`}
                    >
                      {item.available ? <Eye size={14} strokeWidth={1.5} /> : <EyeOff size={14} strokeWidth={1.5} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs transition-colors hover:bg-red-500/10"
                      style={{
                        background: "rgba(194,59,46,0.08)",
                        color: "rgba(194,59,46,0.7)",
                      }}
                      aria-label={`Eliminar ${item.name.es}`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Formulario drawer */}
      <AnimatePresence>
        {formItem !== null && (
          <ItemForm
            key="item-form"
            initial={formItem === "new" ? undefined : formItem}
            onSave={handleSave}
            onCancel={() => setFormItem(null)}
          />
        )}
      </AnimatePresence>

      {/* Confirmación eliminación */}
      <AnimatePresence>
        {deleteTarget && (
          <DeleteConfirm
            key="delete-confirm"
            name={deleteTarget.name.es}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Root: decide si mostrar PIN o Dashboard ───────────────────────────────────
export function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const ok = sessionStorage.getItem(SESSION_KEY) === "1";
    setAuthed(ok);
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div
        className="flex min-h-[100dvh] items-center justify-center"
        style={{ background: "#08090c" }}
      />
    );
  }

  if (!authed) {
    return <PinScreen onSuccess={() => setAuthed(true)} />;
  }

  return <Dashboard />;
}
