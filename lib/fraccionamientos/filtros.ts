import { ORDEN_ESTADOS } from "./estados";
import type { EstadoFraccionamiento, FraccionamientoPublico } from "./tipos";

export const TODAS_LAS_ZONAS = "todas";

export type Filtros = {
  nombre: string;
  estados: Record<EstadoFraccionamiento, boolean>;
  zona: string;
};

export const FILTROS_INICIALES: Filtros = {
  nombre: "",
  estados: { subido: true, en_proceso: true, municipalizado: true },
  zona: TODAS_LAS_ZONAS,
};

export const normalizar = (t: string) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Aplica nombre y zona (sin estado), para poder contar por estado. */
function filtrarSinEstado(lista: FraccionamientoPublico[], f: Filtros) {
  const q = normalizar(f.nombre);
  return lista.filter(
    (x) =>
      (f.zona === TODAS_LAS_ZONAS || x.zona === f.zona) &&
      (!q || normalizar(x.nombre).includes(q)),
  );
}

export function aplicarFiltros(lista: FraccionamientoPublico[], f: Filtros) {
  return filtrarSinEstado(lista, f).filter((x) => f.estados[x.estado]);
}

export function contarPorEstado(lista: FraccionamientoPublico[], f: Filtros) {
  const base = filtrarSinEstado(lista, f);
  return Object.fromEntries(
    ORDEN_ESTADOS.map((e) => [e, base.filter((x) => x.estado === e).length]),
  ) as Record<EstadoFraccionamiento, number>;
}

export function obtenerZonas(lista: FraccionamientoPublico[]) {
  return [...new Set(lista.map((x) => x.zona))].sort((a, b) => a.localeCompare(b, "es"));
}

export function filtrosActivos(f: Filtros) {
  let n = 0;
  if (f.nombre.trim()) n++;
  if (f.zona !== TODAS_LAS_ZONAS) n++;
  if (ORDEN_ESTADOS.some((e) => !f.estados[e])) n++;
  return n;
}
