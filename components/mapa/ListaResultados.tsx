"use client";

import { ESTADOS } from "@/lib/fraccionamientos/estados";
import type { FraccionamientoPublico } from "@/lib/fraccionamientos/tipos";

type Props = {
  items: FraccionamientoPublico[];
  total: number;
  seleccionadoId: string | null;
  onSeleccionar: (id: string) => void;
};

export default function ListaResultados({ items, total, seleccionadoId, onSeleccionar }: Props) {
  return (
    <div className="flex flex-col">
      <div className="mb-1.5 flex items-baseline justify-between border-b border-linea-suave pb-2">
        <h2 className="font-serif text-[17px] font-semibold text-titulo">Resultados</h2>
        <span className="text-sm text-tinta-3" aria-live="polite">
          {items.length} de {total}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="py-2 text-sm text-tinta-3">Ningún fraccionamiento coincide con los filtros.</p>
      ) : (
        <ul>
          {items.map((f) => {
            const activo = f.id === seleccionadoId;
            return (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => onSeleccionar(f.id)}
                  aria-current={activo ? "true" : undefined}
                  className={`flex min-h-11 w-full items-center gap-2.5 border-l-[3px] px-2.5 py-1.5 text-left hover:bg-fondo-suave ${
                    activo ? "border-acento bg-seleccion" : "border-transparent"
                  }`}
                >
                  <span className={`h-[9px] w-[9px] shrink-0 ${ESTADOS[f.estado].clases.muestra}`} aria-hidden="true" />
                  <span className="flex-1 text-sm text-tinta">{f.nombre}</span>
                  <span className="text-xs text-tinta-3">{ESTADOS[f.estado].etiqueta}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
