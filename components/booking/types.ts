/** Configuración declarativa del motor de reservas reutilizable. */

export type ControlKind = "counter" | "select" | "timeslot";

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
}

export interface BookingControl {
  id: string;
  kind: ControlKind;
  label: string;
  /** counter */
  min?: number;
  max?: number;
  defaultValue?: number;
  unitSingular?: string;
  unitPlural?: string;
  /** select */
  options?: SelectOption[];
  /** timeslot */
  slots?: string[];
}

export interface BookingConfig {
  /** Modo de fecha: una sola fecha o un rango (check-in / check-out). */
  dateMode: "single" | "range";
  dateLabel: string;
  /** Controles adicionales (huéspedes, tipo, profesional, etc.). */
  controls: BookingControl[];
  /** Texto del botón de confirmación. */
  submitLabel: string;
  /** Etiqueta de la reserva confirmada (ej. "Reserva", "Cita"). */
  confirmationNoun: string;
  /** Prefijo del código de confirmación (ej. "MA" -> MA-3F8K). */
  codePrefix: string;
  /** Mensaje bajo el título de confirmación. */
  confirmationNote: string;
}

export interface BookingSelection {
  date?: string;
  dateEnd?: string;
  values: Record<string, string | number>;
}
