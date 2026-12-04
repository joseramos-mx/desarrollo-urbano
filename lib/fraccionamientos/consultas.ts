import "server-only";
import { FRACCIONAMIENTOS_EJEMPLO } from "./datos-ejemplo";
import { ORDEN_ESTADOS } from "./estados";
import { normalizar, obtenerZonas } from "./filtros";
import { TAMANO_PAGINA, type ParamsListado } from "./listado";
import type { EstadoFraccionamiento, FraccionamientoPublico } from "./tipos";

/**
 * Lista de fraccionamientos visibles para el público.
 *
 * Cuando se conecte Supabase, esta función debe leer de una vista pública
 * (por ejemplo `fraccionamientos_publicos`) que solo exponga las columnas de
 * `FraccionamientoPublico`, protegida con RLS. Así ningún dato restringido
 * llega al navegador, aunque alguien inspeccione la respuesta.
 */
export async function obtenerFraccionamientosPublicos(): Promise<FraccionamientoPublico[]> {
  return FRACCIONAMIENTOS_EJEMPLO;
}

export type ResultadoListado = {
  filas: FraccionamientoPublico[];
  total: number;
  pagina: number;
  totalPaginas: number;
  /** Conteo por estado con los filtros de nombre y zona aplicados */
  porEstado: Record<EstadoFraccionamiento, number>;
  zonas: string[];
};

/**
 * Listado filtrado, ordenado y paginado en el servidor.
 *
 * Con Supabase esto se traduce a una sola consulta sobre la vista pública:
 *   .ilike("nombre", `%${q}%`).eq("estado", ...).eq("zona", ...)
 *   .order(columna, { ascending }).range(desde, hasta)  con { count: "exact" }
 * Así solo viajan al navegador las filas de la página actual.
 */
export async function obtenerListado(p: ParamsListado): Promise<ResultadoListado> {
  const todos = await obtenerFraccionamientosPublicos();
  const q = normalizar(p.q);

  const base = todos.filter(
    (f) => (!p.zona || f.zona === p.zona) && (!q || normalizar(f.nombre).includes(q)),
  );
  const filtrados = p.estado ? base.filter((f) => f.estado === p.estado) : base;

  const [campo, dir] = p.orden.split("-") as ["nombre" | "cambio" | "lotes", "asc" | "desc"];
  const signo = dir === "asc" ? 1 : -1;
  const ordenados = [...filtrados].sort((a, b) => {
    if (campo === "nombre") return signo * a.nombre.localeCompare(b.nombre, "es");
    if (campo === "lotes") return signo * (a.lotes - b.lotes);
    return signo * a.ultimoCambioEstado.localeCompare(b.ultimoCambioEstado);
  });

  const total = ordenados.length;
  const totalPaginas = Math.max(1, Math.ceil(total / TAMANO_PAGINA));
  const pagina = Math.min(p.pagina, totalPaginas);
  const desde = (pagina - 1) * TAMANO_PAGINA;

  return {
    filas: ordenados.slice(desde, desde + TAMANO_PAGINA),
    total,
    pagina,
    totalPaginas,
    porEstado: Object.fromEntries(
      ORDEN_ESTADOS.map((e) => [e, base.filter((f) => f.estado === e).length]),
    ) as Record<EstadoFraccionamiento, number>,
    zonas: obtenerZonas(todos),
  };
}
