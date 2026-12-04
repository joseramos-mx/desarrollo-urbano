import Link from "next/link";
import { ESTADOS, ORDEN_ESTADOS } from "@/lib/fraccionamientos/estados";
import { hrefListado, type ParamsListado } from "@/lib/fraccionamientos/listado";
import type { EstadoFraccionamiento } from "@/lib/fraccionamientos/tipos";

type Props = {
  params: ParamsListado;
  porEstado: Record<EstadoFraccionamiento, number>;
};

/** Totales por estado; cada tarjeta filtra el listado por ese estado. */
export default function ResumenEstados({ params, porEstado }: Props) {
  const total = ORDEN_ESTADOS.reduce((s, e) => s + porEstado[e], 0);
  const tarjetas = [
    { clave: null, etiqueta: "Todos", valor: total, muestra: "bg-azul-700" },
    ...ORDEN_ESTADOS.map((e) => ({
      clave: e,
      etiqueta: ESTADOS[e].etiqueta,
      valor: porEstado[e],
      muestra: ESTADOS[e].clases.muestra,
    })),
  ];

  return (
    <nav aria-label="Filtrar por estado">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tarjetas.map((t) => {
          const activo = params.estado === t.clave;
          return (
            <li key={t.etiqueta}>
              <Link
                href={hrefListado(params, { estado: t.clave, pagina: 1 })}
                scroll={false}
                aria-current={activo ? "true" : undefined}
                className={`flex flex-col gap-1 border bg-superficie px-4 py-3 hover:bg-fondo-suave ${
                  activo ? "border-acento border-t-[3px]" : "border-linea border-t-[3px] border-t-linea-suave"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-tinta-3 uppercase">
                  <span className={`h-2.5 w-2.5 ${t.muestra}`} aria-hidden="true" />
                  {t.etiqueta}
                </span>
                <span className="font-serif text-2xl font-semibold text-tinta sm:text-[28px]">{t.valor}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
