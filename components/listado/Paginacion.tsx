import Link from "next/link";
import { hrefListado, TAMANO_PAGINA, type ParamsListado } from "@/lib/fraccionamientos/listado";

type Props = { params: ParamsListado; pagina: number; totalPaginas: number; total: number };

/** Números a mostrar: primera, última y vecinas de la actual, con "…" entre huecos. */
function paginasVisibles(actual: number, total: number): (number | "…")[] {
  const set = new Set([1, total, actual - 1, actual, actual + 1].filter((n) => n >= 1 && n <= total));
  const nums = [...set].sort((a, b) => a - b);
  const salida: (number | "…")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) salida.push("…");
    salida.push(n);
  });
  return salida;
}

const boton =
  "inline-flex h-11 min-w-11 items-center justify-center rounded border px-3 text-sm font-semibold";

export default function Paginacion({ params, pagina, totalPaginas, total }: Props) {
  const desde = total === 0 ? 0 : (pagina - 1) * TAMANO_PAGINA + 1;
  const hasta = Math.min(pagina * TAMANO_PAGINA, total);

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-tinta-3" aria-live="polite">
        Mostrando <strong className="text-tinta">{desde}–{hasta}</strong> de{" "}
        <strong className="text-tinta">{total}</strong> fraccionamientos
      </p>

      {totalPaginas > 1 && (
        <nav aria-label="Paginación">
          <ul className="flex flex-wrap items-center gap-1.5">
            <li>
              {pagina > 1 ? (
                <Link href={hrefListado(params, { pagina: pagina - 1 })} className={`${boton} border-linea bg-superficie text-acento hover:bg-fondo-suave`}>
                  <span aria-hidden="true">‹</span>
                  <span className="sr-only sm:not-sr-only sm:ml-1">Anterior</span>
                </Link>
              ) : (
                <span className={`${boton} border-linea-suave text-tinta-4`} aria-disabled="true">
                  <span aria-hidden="true">‹</span>
                  <span className="sr-only sm:not-sr-only sm:ml-1">Anterior</span>
                </span>
              )}
            </li>
            {paginasVisibles(pagina, totalPaginas).map((n, i) =>
              n === "…" ? (
                <li key={`h${i}`} className="px-1 text-tinta-4" aria-hidden="true">…</li>
              ) : (
                <li key={n}>
                  <Link
                    href={hrefListado(params, { pagina: n })}
                    aria-current={n === pagina ? "page" : undefined}
                    aria-label={`Página ${n}`}
                    className={`${boton} ${
                      n === pagina ? "border-azul-700 bg-azul-700 text-white" : "border-linea bg-superficie text-tinta hover:bg-fondo-suave"
                    }`}
                  >
                    {n}
                  </Link>
                </li>
              ),
            )}
            <li>
              {pagina < totalPaginas ? (
                <Link href={hrefListado(params, { pagina: pagina + 1 })} className={`${boton} border-linea bg-superficie text-acento hover:bg-fondo-suave`}>
                  <span className="sr-only sm:not-sr-only sm:mr-1">Siguiente</span>
                  <span aria-hidden="true">›</span>
                </Link>
              ) : (
                <span className={`${boton} border-linea-suave text-tinta-4`} aria-disabled="true">
                  <span className="sr-only sm:not-sr-only sm:mr-1">Siguiente</span>
                  <span aria-hidden="true">›</span>
                </span>
              )}
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
