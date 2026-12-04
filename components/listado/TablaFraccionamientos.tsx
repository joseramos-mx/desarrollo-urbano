import Link from "next/link";
import InsigniaEstado from "@/components/ui/InsigniaEstado";
import { hrefListado, type Orden, type ParamsListado } from "@/lib/fraccionamientos/listado";
import type { FraccionamientoPublico } from "@/lib/fraccionamientos/tipos";
import { formatearFecha, formatearNumero } from "@/lib/formato";

type Props = { filas: FraccionamientoPublico[]; params: ParamsListado };

const hrefMapa = (f: FraccionamientoPublico) => `/?fraccionamiento=${encodeURIComponent(f.id)}`;

export default function TablaFraccionamientos({ filas, params }: Props) {
  return (
    <>
      {/* Escritorio y tableta horizontal: tabla */}
      <div className="hidden overflow-x-auto border border-linea bg-superficie md:block">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Fraccionamientos registrados</caption>
          <thead className="border-b-2 border-azul-700 bg-fondo-suave text-left">
            <tr>
              <Th>Clave</Th>
              <ThOrdenable campo="nombre" params={params}>Nombre</ThOrdenable>
              <Th>Estado</Th>
              <Th>Zona</Th>
              <ThOrdenable campo="lotes" params={params} derecha>Lotes</ThOrdenable>
              <Th derecha>Superficie</Th>
              <ThOrdenable campo="cambio" params={params}>Último cambio</ThOrdenable>
              <Th><span className="sr-only">Acciones</span></Th>
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.id} className="border-b border-linea-suave last:border-0 hover:bg-fondo-suave">
                <td className="px-4 py-3 text-tinta-3 tabular-nums">{f.clave}</td>
                <th scope="row" className="px-4 py-3 text-left font-semibold">{f.nombre}</th>
                <td className="px-4 py-3"><InsigniaEstado estado={f.estado} /></td>
                <td className="px-4 py-3">{f.zona}</td>
                <td className="px-4 py-3 text-right tabular-nums">{formatearNumero(f.lotes)}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{f.superficieHa} ha</td>
                <td className="px-4 py-3 whitespace-nowrap tabular-nums">{formatearFecha(f.ultimoCambioEstado)}</td>
                <td className="px-4 py-2 text-right">
                  <Link
                    href={hrefMapa(f)}
                    aria-label={`Ver ${f.nombre} en el mapa`}
                    className="inline-flex h-9 items-center gap-1.5 rounded border border-linea px-3 text-[13px] font-semibold whitespace-nowrap text-acento hover:bg-seleccion"
                  >
                    <IconoMapa />
                    Ver en mapa
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Celular: tarjetas */}
      <ul className="flex flex-col gap-3 md:hidden">
        {filas.map((f) => (
          <li key={f.id} className="border border-linea border-l-[3px] border-l-azul-700 bg-superficie p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-lg leading-tight font-semibold">{f.nombre}</h2>
                <p className="mt-0.5 text-xs text-tinta-3">Zona {f.zona} · Clave {f.clave}</p>
              </div>
              <InsigniaEstado estado={f.estado} />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 border-y border-linea-suave py-2.5 text-sm">
              <div>
                <dt className="text-[11px] tracking-[0.06em] text-tinta-4 uppercase">Lotes</dt>
                <dd className="font-semibold tabular-nums">{formatearNumero(f.lotes)}</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.06em] text-tinta-4 uppercase">Superficie</dt>
                <dd className="font-semibold tabular-nums">{f.superficieHa} ha</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.06em] text-tinta-4 uppercase">Cambio</dt>
                <dd className="font-semibold tabular-nums">{formatearFecha(f.ultimoCambioEstado)}</dd>
              </div>
            </dl>
            <Link
              href={hrefMapa(f)}
              aria-label={`Ver ${f.nombre} en el mapa`}
              className="mt-3 flex h-11 items-center justify-center gap-1.5 rounded border border-acento text-sm font-semibold text-acento hover:bg-seleccion"
            >
              <IconoMapa />
              Ver en mapa
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Th({ children, derecha }: { children: React.ReactNode; derecha?: boolean }) {
  return (
    <th scope="col" className={`px-4 py-3 text-xs font-semibold tracking-[0.06em] whitespace-nowrap text-tinta-2 uppercase ${derecha ? "text-right" : ""}`}>
      {children}
    </th>
  );
}

/** Encabezado que ordena al hacer clic; alterna ascendente/descendente. */
function ThOrdenable({
  campo,
  params,
  derecha,
  children,
}: {
  campo: "nombre" | "lotes" | "cambio";
  params: ParamsListado;
  derecha?: boolean;
  children: React.ReactNode;
}) {
  const [actualCampo, actualDir] = params.orden.split("-");
  const activo = actualCampo === campo;
  // Primer clic: A–Z para nombre; mayor primero para lotes y fechas
  const inicial = campo === "nombre" ? "asc" : "desc";
  const siguiente = (activo ? (actualDir === "asc" ? "desc" : "asc") : inicial) as "asc" | "desc";
  const orden = `${campo}-${siguiente}` as Orden;

  return (
    <th
      scope="col"
      aria-sort={activo ? (actualDir === "asc" ? "ascending" : "descending") : undefined}
      className={`px-4 py-1.5 ${derecha ? "text-right" : ""}`}
    >
      <Link
        href={hrefListado(params, { orden, pagina: 1 })}
        scroll={false}
        className={`inline-flex min-h-9 items-center gap-1 text-xs font-semibold tracking-[0.06em] whitespace-nowrap uppercase hover:text-acento ${
          activo ? "text-acento" : "text-tinta-2"
        }`}
      >
        {children}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={activo ? "" : "opacity-40"}>
          {activo && actualDir === "asc" ? (
            <path d="M6 2 L10 8 H2 Z" fill="currentColor" />
          ) : activo ? (
            <path d="M6 10 L10 4 H2 Z" fill="currentColor" />
          ) : (
            <path d="M6 1 L9 5 H3 Z M6 11 L9 7 H3 Z" fill="currentColor" />
          )}
        </svg>
      </Link>
    </th>
  );
}

function IconoMapa() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
