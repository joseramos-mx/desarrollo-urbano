import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FiltrosListado from "@/components/listado/FiltrosListado";
import Paginacion from "@/components/listado/Paginacion";
import ResumenEstados from "@/components/listado/ResumenEstados";
import TablaFraccionamientos from "@/components/listado/TablaFraccionamientos";
import EncabezadoPagina from "@/components/ui/EncabezadoPagina";
import { obtenerListado } from "@/lib/fraccionamientos/consultas";
import { leerParams } from "@/lib/fraccionamientos/listado";

export const metadata: Metadata = {
  title: "Listado de fraccionamientos",
  description: "Consulta, filtra y ordena los fraccionamientos registrados en el municipio.",
};

export default function ListadoPage({ searchParams }: PageProps<"/listado">) {
  return (
    <>
      <EncabezadoPagina
        titulo="Listado de fraccionamientos"
        descripcion="Consulta, filtra y ordena los fraccionamientos registrados en el municipio."
        migas={[{ etiqueta: "Inicio", href: "/" }, { etiqueta: "Fraccionamientos" }, { etiqueta: "Listado" }]}
      />
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-4 pb-10 sm:px-8">
        {/* Los parámetros de la URL hacen esta parte dinámica; el encabezado se sirve de inmediato */}
        <Suspense fallback={<Cargando />}>
          <Listado searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function Listado({ searchParams }: { searchParams: PageProps<"/listado">["searchParams"] }) {
  const params = leerParams(await searchParams);
  const r = await obtenerListado(params);

  return (
    <>
      <ResumenEstados params={params} porEstado={r.porEstado} />
      <FiltrosListado params={params} zonas={r.zonas} />

      {r.filas.length === 0 ? (
        <div className="border border-linea bg-superficie px-6 py-12 text-center">
          <p className="font-serif text-lg font-semibold">Sin resultados</p>
          <p className="mt-1 text-sm text-tinta-3">Ningún fraccionamiento coincide con los filtros seleccionados.</p>
          <Link href="/listado" className="mt-4 inline-flex h-11 items-center rounded bg-azul-700 px-5 text-sm font-semibold text-white hover:bg-azul-950">
            Ver todos
          </Link>
        </div>
      ) : (
        <>
          <TablaFraccionamientos filas={r.filas} params={{ ...params, pagina: r.pagina }} />
          <Paginacion params={params} pagina={r.pagina} totalPaginas={r.totalPaginas} total={r.total} />
        </>
      )}
    </>
  );
}

function Cargando() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Cargando listado">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[84px] animate-pulse border border-linea bg-superficie" />
        ))}
      </div>
      <div className="h-[110px] animate-pulse border border-linea bg-superficie" />
      <div className="h-[420px] animate-pulse border border-linea bg-superficie" />
    </div>
  );
}
