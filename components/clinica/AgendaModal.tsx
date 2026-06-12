"use client";

import { useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import type { BookingConfig } from "@/components/booking/types";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  config: BookingConfig;
};

export function AgendaModal({ isOpen, onClose, config }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Trap focus inside modal
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const modal = overlayRef.current;
      if (!modal) return;

      const focusable = modal.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    },
    [isOpen, onClose]
  );

  // Scroll lock + focus management
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Focus the close button after animation
      const timeout = window.setTimeout(() => closeBtnRef.current?.focus(), 80);
      return () => {
        clearTimeout(timeout);
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    }
  }, [isOpen, handleKeyDown]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
          style={{ background: "rgba(58,43,51,0.6)", backdropFilter: "blur(6px)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="agenda-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full overflow-hidden rounded-t-3xl sm:max-w-3xl sm:rounded-3xl"
            style={{
              background: "#f7f4f1",
              maxHeight: "90svh",
              overflowY: "auto",
            }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between border-b px-6 py-4 sm:px-8"
              style={{ background: "#f7f4f1", borderColor: "rgba(58,43,51,0.08)" }}
            >
              <h2
                id="agenda-modal-title"
                className="font-display text-xl"
                style={{ fontFamily: "var(--font-display)", color: "#3a2b33" }}
              >
                Agendar cita
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar modal"
                className="grid size-9 place-items-center rounded-full transition hover:bg-current/10 active:scale-95"
                style={{ color: "#3a2b33" }}
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Widget */}
            <div className="px-6 pb-8 pt-4 sm:px-8">
              <ReservationWidget
                config={config}
                accentClass="bg-[#c98a86] text-white"
                buttonClass="bg-[#c98a86] text-white"
                className="border-none p-0 rounded-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
