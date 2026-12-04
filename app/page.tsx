import Link from "next/link";
import ExploradorFraccionamientos from "@/components/mapa/ExploradorFraccionamientos";
import { obtenerFraccionamientosPublicos } from "@/lib/fraccionamientos/consultas";

export default async function Home() {
  const fraccionamientos = await obtenerFraccionamientosPublicos();
  // Pendiente: leer la sesión de Supabase en el servidor para saber si hay usuario autenticado
  const autenticado = false;

  return (
    <>
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-5 pb-5 sm:px-8 sm:pt-6">
        <nav aria-label="Ruta" className="mb-2 text-xs text-tinta-4">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link href="/" className="underline-offset-2 hover:underline">Inicio</Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>Fraccionamientos</li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Mapa</li>
          </ol>
        </nav>
        <h1 className="font-serif text-[26px] leading-tight font-semibold sm:text-[32px]">
          Mapa de fraccionamientos
        </h1>
        <div className="mt-2.5 mb-2 h-[3px] w-14 bg-azul-300" aria-hidden="true" />
        <p className="max-w-[640px] text-sm text-tinta-3">
          Consulta la ubicación y el estado de los fraccionamientos registrados en el municipio.
        </p>
      </div>

      <ExploradorFraccionamientos fraccionamientos={fraccionamientos} autenticado={autenticado} />
    </>
  );
}
