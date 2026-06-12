import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Color del cuadrado indicador y el texto. Default bronce Casa Marea. */
  color?: string;
  /** Opacidad del texto (el cuadrado siempre va a opacidad plena). */
  textOpacity?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Etiqueta de sección estilo "ficha técnica" (referencia T1 Energy):
 * un cuadrado sólido de 4px precede el texto en mayúsculas con tracking amplio.
 * El cuadrado reemplaza al bullet/ícono convencional y da una cualidad
 * "de instrumento" — machined dial-indicator.
 */
export function SectionLabel({
  children,
  color = "#c9a86a",
  textOpacity = 1,
  className,
  style,
}: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className ?? ""}`}
      style={style}
    >
      <span
        aria-hidden
        style={{ width: 4, height: 4, background: color, flexShrink: 0 }}
      />
      <span
        className="text-[0.62rem] uppercase"
        style={{
          letterSpacing: "0.28em",
          color,
          opacity: textOpacity,
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </span>
    </span>
  );
}
