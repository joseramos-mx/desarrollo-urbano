"use client";

import { useEffect, useRef } from "react";

type Props = {
  titulo: string;
  descripcion?: string;
  onCerrar: () => void;
  children: React.ReactNode;
  /** "lateral": panel a la derecha en escritorio; hoja inferior en celular */
  variante?: "centro" | "lateral";
};

/** Modal con el elemento nativo <dialog>: foco atrapado, Escape y fondo accesibles. */
export default function Modal({ titulo, descripcion, onCerrar, children, variante = "centro" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => d?.close();
  }, []);

  const posicion =
    variante === "lateral"
      ? "m-0 mt-auto ml-auto h-auto max-h-[88svh] w-full rounded-t-xl sm:h-svh sm:max-h-none sm:max-w-[440px] sm:rounded-none"
      : "m-auto max-h-[92svh] w-[calc(100%-2rem)] max-w-[520px]";

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-titulo"
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      onClick={(e) => e.target === ref.current && onCerrar()}
      className={`${posicion} overflow-hidden border-t-[5px] border-acento bg-superficie p-0 text-tinta shadow-[0_14px_44px_rgba(10,25,50,.3)] backdrop:bg-[rgba(10,25,50,.45)] ${
        variante === "lateral" && "sm:max-h-svh"
      }`}
    >
      <div className="flex max-h-[inherit] flex-col sm:h-full">
        <div className="flex items-start justify-between gap-4 border-b border-linea-suave bg-fondo-suave px-5 py-4 sm:px-6">
          <div>
            <h2 id="modal-titulo" className="font-serif text-xl font-semibold sm:text-2xl">{titulo}</h2>
            {descripcion && <p className="mt-1 text-sm text-tinta-3">{descripcion}</p>}
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-linea bg-superficie hover:bg-fondo"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
}
