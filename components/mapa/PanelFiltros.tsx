"use client";

import { useId } from "react";
import { ESTADOS, ORDEN_ESTADOS } from "@/lib/fraccionamientos/estados";
import { TODAS_LAS_ZONAS, type Filtros } from "@/lib/fraccionamientos/filtros";
import type { EstadoFraccionamiento } from "@/lib/fraccionamientos/tipos";

type Props = {
  filtros: Filtros;
  onCambiar: (f: Filtros) => void;
  onLimpiar: () => void;
  conteos: Record<EstadoFraccionamiento, number>;
  zonas: string[];
};

const etiqueta = "text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase";
const campo =
  "h-11 w-full rounded border border-campo bg-superficie text-sm text-tinta outline-none focus:border-acento focus:ring-2 focus:ring-seleccion";

export default function PanelFiltros({ filtros, onCambiar, onLimpiar, conteos, zonas }: Props) {
  const id = useId();

  const alternarEstado = (e: EstadoFraccionamiento) =>
    onCambiar({ ...filtros, estados: { ...filtros.estados, [e]: !filtros.estados[e] } });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-linea-suave pb-3">
        <h2 className="font-serif text-xl font-semibold text-titulo">Filtros</h2>
        <button
          type="button"
          onClick={onLimpiar}
          className="h-9 px-2 text-sm font-semibold text-acento underline underline-offset-2 hover:text-titulo"
        >
          Limpiar filtros
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-nombre`} className={etiqueta}>
          Nombre del fraccionamiento
        </label>
        <div className="relative">
          <svg className="pointer-events-none absolute top-3.5 left-3 h-4 w-4 text-tinta-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            id={`${id}-nombre`}
            type="search"
            placeholder="Escribe un nombre"
            autoComplete="off"
            maxLength={100}
            value={filtros.nombre}
            onChange={(e) => onCambiar({ ...filtros, nombre: e.target.value })}
            className={`${campo} pr-3 pl-9`}
          />
        </div>
      </div>

      <fieldset className="flex flex-col">
        <legend className={`${etiqueta} mb-2`}>Estado</legend>
        {ORDEN_ESTADOS.map((e) => (
          <label key={e} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={filtros.estados[e]}
              onChange={() => alternarEstado(e)}
              className="h-[18px] w-[18px] accent-azul-700"
            />
            <span className={`h-3 w-3 ${ESTADOS[e].clases.muestra}`} aria-hidden="true" />
            <span className="flex-1">{ESTADOS[e].etiqueta}</span>
            <span className="text-xs text-tinta-3 tabular-nums">{conteos[e]}</span>
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-zona`} className={etiqueta}>
          Ubicación / zona
        </label>
        <select
          id={`${id}-zona`}
          value={filtros.zona}
          onChange={(e) => onCambiar({ ...filtros, zona: e.target.value })}
          className={`${campo} px-2.5`}
        >
          <option value={TODAS_LAS_ZONAS}>Todas las zonas</option>
          {zonas.map((z) => (
            <option key={z} value={z}>
              {z}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
