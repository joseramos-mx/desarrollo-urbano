"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import {
  aplicarFiltros,
  contarPorEstado,
  FILTROS_INICIALES,
  filtrosActivos,
  obtenerZonas,
  type Filtros,
} from "@/lib/fraccionamientos/filtros";
import type { FraccionamientoPublico } from "@/lib/fraccionamientos/tipos";
import FichaFraccionamiento from "./FichaFraccionamiento";
import ListaResultados from "./ListaResultados";
import MapaGoogle from "./MapaGoogle";
import PanelFiltros from "./PanelFiltros";
import SeleccionDesdeUrl from "./SeleccionDesdeUrl";
import SelectorVista from "./SelectorVista";
import Simbologia from "./Simbologia";
import type { VistaMapa } from "./tipos";

type Props = {
  fraccionamientos: FraccionamientoPublico[];
  autenticado: boolean;
  /** Fraccionamiento a mostrar al abrir la página (viene de ?fraccionamiento=) */
  seleccionInicial?: string | null;
};

export default function ExploradorFraccionamientos({ fraccionamientos, autenticado, seleccionInicial = null }: Props) {
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [vista, setVista] = useState<VistaMapa>("poligonos");
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(seleccionInicial);
  const [filtrosMovil, setFiltrosMovil] = useState(false);

  const items = useMemo(() => aplicarFiltros(fraccionamientos, filtros), [fraccionamientos, filtros]);
  const conteos = useMemo(() => contarPorEstado(fraccionamientos, filtros), [fraccionamientos, filtros]);
  const zonas = useMemo(() => obtenerZonas(fraccionamientos), [fraccionamientos]);
  const seleccionado = items.find((f) => f.id === seleccionadoId) ?? null;
  const nActivos = filtrosActivos(filtros);

  const cerrarFicha = useCallback(() => setSeleccionadoId(null), []);
  const limpiar = () => setFiltros(FILTROS_INICIALES);

  const panel = (
    <PanelFiltros filtros={filtros} onCambiar={setFiltros} onLimpiar={limpiar} conteos={conteos} zonas={zonas} />
  );
  const lista = (
    <ListaResultados
      items={items}
      total={fraccionamientos.length}
      seleccionadoId={seleccionadoId}
      onSeleccionar={setSeleccionadoId}
    />
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] pb-8 sm:px-8">
      <Suspense fallback={null}>
        <SeleccionDesdeUrl onSeleccionar={setSeleccionadoId} />
      </Suspense>
      <div className="flex flex-col border-y border-linea bg-superficie sm:border-x lg:flex-row">
        {/* Filtros: columna fija en escritorio */}
        <aside className="hidden w-[320px] shrink-0 flex-col gap-6 border-r border-linea-suave p-6 lg:flex" aria-label="Filtros y resultados">
          {panel}
          {lista}
        </aside>

        <section aria-label="Mapa de fraccionamientos" className="relative h-[68svh] min-h-[440px] flex-1 bg-mapa lg:h-auto lg:min-h-[776px]">
          <MapaGoogle items={items} vista={vista} seleccionadoId={seleccionadoId} onSeleccionar={setSeleccionadoId} />

          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 sm:top-4 sm:left-4">
            <SelectorVista vista={vista} onCambiar={setVista} />
            <button
              type="button"
              onClick={() => setFiltrosMovil(true)}
              className="inline-flex h-11 items-center gap-2 rounded border border-linea bg-superficie px-3.5 text-[13px] font-semibold text-titulo shadow-sm lg:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Filtros
              {nActivos > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-azul-700 px-1 text-[11px] text-white">
                  {nActivos}
                </span>
              )}
            </button>
          </div>

          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
            <Simbologia vista={vista} />
          </div>

          {seleccionado && (
            <FichaFraccionamiento fraccionamiento={seleccionado} autenticado={autenticado} onCerrar={cerrarFicha} />
          )}
        </section>
      </div>

      {/* Resultados debajo del mapa en móvil y tableta */}
      <div className="border-b border-linea bg-superficie p-4 sm:border-x lg:hidden">{lista}</div>

      {/* Filtros en hoja inferior (móvil y tableta) */}
      {filtrosMovil && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <button
            type="button"
            aria-label="Cerrar filtros"
            tabIndex={-1}
            onClick={() => setFiltrosMovil(false)}
            className="absolute inset-0 cursor-default bg-[rgba(10,25,50,.35)]"
          />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-xl bg-superficie">
            <div className="flex justify-center pt-2" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-linea" />
            </div>
            <div className="overflow-y-auto px-5 pt-3 pb-4">{panel}</div>
            <div className="border-t border-linea-suave px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setFiltrosMovil(false)}
                className="h-12 w-full rounded bg-azul-700 font-semibold text-white"
              >
                Ver {items.length} {items.length === 1 ? "resultado" : "resultados"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
