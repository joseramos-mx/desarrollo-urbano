import { ORDEN_ESTADOS } from "./estados";
import type { EstadoFraccionamiento } from "./tipos";

export const TAMANO_PAGINA = 10;

export const ORDENES = {
  "nombre-asc": "Nombre (A–Z)",
  "nombre-desc": "Nombre (Z–A)",
  "cambio-desc": "Cambio más reciente",
  "cambio-asc": "Cambio más antiguo",
  "lotes-desc": "Más lotes",
  "lotes-asc": "Menos lotes",
} as const;

export type Orden = keyof typeof ORDENES;
export const ORDEN_PREDETERMINADO: Orden = "nombre-asc";

/** Parámetros del listado, ya validados. Nunca se usan los valores de la URL sin pasar por aquí. */
export type ParamsListado = {
  q: string;
  estado: EstadoFraccionamiento | null;
  zona: string | null;
  orden: Orden;
  pagina: number;
};

type SearchParams = Record<string, string | string[] | undefined>;

const primero = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function leerParams(sp: SearchParams): ParamsListado {
  const q = primero(sp.q).trim().slice(0, 100);
  const estadoCrudo = primero(sp.estado);
  const estado = (ORDEN_ESTADOS as string[]).includes(estadoCrudo)
    ? (estadoCrudo as EstadoFraccionamiento)
    : null;
  const zona = primero(sp.zona).trim().slice(0, 60) || null;
  const ordenCrudo = primero(sp.orden);
  const orden = ordenCrudo in ORDENES ? (ordenCrudo as Orden) : ORDEN_PREDETERMINADO;
  const n = Number.parseInt(primero(sp.pagina), 10);
  const pagina = Number.isFinite(n) && n >= 1 && n <= 10_000 ? n : 1;
  return { q, estado, zona, orden, pagina };
}

/** Construye la URL del listado cambiando solo algunos parámetros. */
export function hrefListado(actual: ParamsListado, cambios: Partial<ParamsListado>) {
  const p = { ...actual, ...cambios };
  const sp = new URLSearchParams();
  if (p.q) sp.set("q", p.q);
  if (p.estado) sp.set("estado", p.estado);
  if (p.zona) sp.set("zona", p.zona);
  if (p.orden !== ORDEN_PREDETERMINADO) sp.set("orden", p.orden);
  if (p.pagina > 1) sp.set("pagina", String(p.pagina));
  const qs = sp.toString();
  return qs ? `/listado?${qs}` : "/listado";
}
