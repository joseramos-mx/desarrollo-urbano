"use client";

import type { VistaMapa } from "./tipos";

const OPCIONES: { valor: VistaMapa; etiqueta: string }[] = [
  { valor: "poligonos", etiqueta: "Polígonos" },
  { valor: "burbujas", etiqueta: "Burbujas" },
];

type Props = { vista: VistaMapa; onCambiar: (v: VistaMapa) => void };

export default function SelectorVista({ vista, onCambiar }: Props) {
  return (
    <div role="group" aria-label="Tipo de vista" className="flex rounded border border-linea bg-superficie p-[3px] shadow-sm">
      {OPCIONES.map((o) => {
        const activo = vista === o.valor;
        return (
          <button
            key={o.valor}
            type="button"
            aria-pressed={activo}
            onClick={() => onCambiar(o.valor)}
            className={`h-[38px] rounded-[3px] px-3 text-[13px] font-semibold sm:px-4 ${
              activo ? "bg-azul-700 text-white" : "text-tinta-2 hover:bg-fondo-suave"
            }`}
          >
            {o.etiqueta}
          </button>
        );
      })}
    </div>
  );
}
