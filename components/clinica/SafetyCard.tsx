import { ShieldCheck } from "lucide-react";

export function SafetyCard() {
  return (
    <div
      className="absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-4"
      style={{
        background: "rgba(247,244,241,0.9)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(58,43,51,0.08)",
        boxShadow: "0 8px 32px rgba(58,43,51,0.08)",
      }}
      role="note"
      aria-label="Credenciales de seguridad"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck
          className="mt-0.5 shrink-0 size-4"
          style={{ color: "#c98a86" }}
          strokeWidth={1.5}
        />
        <div>
          <p
            className="text-[0.65rem] font-medium uppercase tracking-[0.2em]"
            style={{ color: "#c98a86", fontFamily: "var(--font-body)" }}
          >
            Seguridad verificada
          </p>
          <ul className="mt-1 space-y-0.5">
            {[
              "ISP registrado · Todos los productos",
              "Médicos titulados · Reg. SIS vigente",
              "Bioseguridad nivel hospitalario",
            ].map((item) => (
              <li
                key={item}
                className="text-xs leading-relaxed opacity-70"
                style={{ color: "#3a2b33" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
