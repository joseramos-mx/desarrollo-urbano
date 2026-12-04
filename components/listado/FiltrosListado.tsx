"use client";

import Form from "next/form";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ESTADOS, ORDEN_ESTADOS } from "@/lib/fraccionamientos/estados";
import { ORDEN_PREDETERMINADO, ORDENES, type ParamsListado } from "@/lib/fraccionamientos/listado";

type Props = { params: ParamsListado; zonas: string[] };

/** Mantiene un valor local que se reinicia cuando cambia el de la URL. */
function useSincronizado(valor: string) {
  const [local, setLocal] = useState(valor);
  const [previo, setPrevio] = useState(valor);
  if (valor !== previo) {
    setPrevio(valor);
    setLocal(valor);
  }
  return [local, setLocal] as const;
}

const etiqueta = "text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase";
const campo =
  "h-11 w-full rounded border border-campo bg-superficie text-sm text-tinta outline-none focus:border-acento focus:ring-2 focus:ring-seleccion";

/**
 * Los campos vacíos o con su valor predeterminado no llevan `name`,
 * así no aparecen en la URL (/listado?estado=en_proceso en lugar de ?q=&zona=...).
 *
 * Formulario GET: funciona aun sin JavaScript. Con JavaScript, next/form
 * navega sin recargar y los cambios se aplican solos.
 */
export default function FiltrosListado({ params, zonas }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [q, setQ] = useSincronizado(params.q);
  const [estado, setEstado] = useSincronizado(params.estado ?? "");
  const [zona, setZona] = useSincronizado(params.zona ?? "");
  const [orden, setOrden] = useSincronizado(params.orden);

  // Búsqueda por nombre: enviar 400 ms después de dejar de escribir
  useEffect(() => {
    if (q.trim() === params.q) return;
    const t = setTimeout(() => formRef.current?.requestSubmit(), 400);
    return () => clearTimeout(t);
  }, [q, params.q]);

  const enviar = () => setTimeout(() => formRef.current?.requestSubmit(), 0);
  const hayFiltros = Boolean(params.q || params.estado || params.zona || params.orden !== ORDEN_PREDETERMINADO);

  return (
    <Form
      ref={formRef}
      action="/listado"
      replace
      scroll={false}
      role="search"
      aria-label="Filtrar fraccionamientos"
      className="grid gap-4 border border-linea bg-superficie p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_auto]"
    >
      <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
        <label htmlFor="l-nombre" className={etiqueta}>
          Nombre del fraccionamiento
        </label>
        <div className="relative">
          <svg className="pointer-events-none absolute top-3.5 left-3 h-4 w-4 text-tinta-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            id="l-nombre"
            name={q.trim() ? "q" : undefined}
            type="search"
            placeholder="Escribe un nombre"
            autoComplete="off"
            maxLength={100}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className={`${campo} pr-3 pl-9`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="l-estado" className={etiqueta}>
          Estado
        </label>
        <select
          id="l-estado"
          name={estado ? "estado" : undefined}
          value={estado}
          onChange={(e) => {
            setEstado(e.target.value);
            enviar();
          }}
          className={`${campo} px-2.5`}
        >
          <option value="">Todos los estados</option>
          {ORDEN_ESTADOS.map((e) => (
            <option key={e} value={e}>
              {ESTADOS[e].etiqueta}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="l-zona" className={etiqueta}>
          Ubicación / zona
        </label>
        <select
          id="l-zona"
          name={zona ? "zona" : undefined}
          value={zona}
          onChange={(e) => {
            setZona(e.target.value);
            enviar();
          }}
          className={`${campo} px-2.5`}
        >
          <option value="">Todas las zonas</option>
          {zonas.map((z) => (
            <option key={z} value={z}>
              {z}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="l-orden" className={etiqueta}>
          Ordenar por
        </label>
        <select
          id="l-orden"
          name={orden !== ORDEN_PREDETERMINADO ? "orden" : undefined}
          value={orden}
          onChange={(e) => {
            setOrden(e.target.value as typeof orden);
            enviar();
          }}
          className={`${campo} px-2.5`}
        >
          {Object.entries(ORDENES).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-1">
        <button
          type="submit"
          className="h-11 flex-1 rounded bg-azul-700 px-5 text-sm font-semibold text-white hover:bg-azul-950 lg:flex-none"
        >
          Buscar
        </button>
        {hayFiltros && (
          <Link
            href="/listado"
            scroll={false}
            className="inline-flex h-11 flex-1 items-center justify-center rounded border border-linea px-4 text-sm font-semibold text-acento hover:bg-fondo-suave lg:flex-none"
          >
            Limpiar
          </Link>
        )}
      </div>
    </Form>
  );
}
