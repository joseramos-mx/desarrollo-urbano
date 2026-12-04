"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ESTADOS, ORDEN_ESTADOS } from "@/lib/fraccionamientos/estados";
import type { FraccionamientoPublico } from "@/lib/fraccionamientos/tipos";
import { formatearFecha, formatearNumero } from "@/lib/formato";

type Props = {
  fraccionamiento: FraccionamientoPublico;
  autenticado: boolean;
  onCerrar: () => void;
};

export default function FichaFraccionamiento({ fraccionamiento: f, autenticado, onCerrar }: Props) {
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const estado = ESTADOS[f.estado];
  const paso = estado.orden;
  const tituloId = `ficha-${f.id}`;

  // Foco inicial y cierre con Escape
  useEffect(() => {
    cerrarRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [f.id, onCerrar]);

  const comoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${f.ubicacion.lat},${f.ubicacion.lng}`;

  return (
    <>
      {/* Fondo: en móvil cubre la pantalla; en escritorio solo el mapa */}
      <button
        type="button"
        aria-label="Cerrar ficha"
        tabIndex={-1}
        onClick={onCerrar}
        className="fixed inset-0 z-50 cursor-default bg-[rgba(10,25,50,.35)] lg:absolute lg:z-10 lg:bg-[rgba(10,25,50,.22)]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88svh] flex-col overflow-y-auto rounded-t-xl border-t-[5px] border-acento bg-superficie shadow-[0_-8px_30px_rgba(10,25,50,.25)] lg:absolute lg:inset-x-auto lg:top-4 lg:right-4 lg:bottom-4 lg:z-20 lg:max-h-none lg:w-[430px] lg:rounded-none lg:shadow-[0_14px_44px_rgba(10,25,50,.28)]"
      >
        {/* Asa para móvil */}
        <div className="flex justify-center pt-2 lg:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-linea" />
        </div>

        <div className="border-b border-linea-suave bg-fondo-suave px-5 pt-3 pb-4 sm:px-6 lg:pt-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-[0.12em] text-acento uppercase">
              Ficha del fraccionamiento
            </span>
            <button
              ref={cerrarRef}
              type="button"
              aria-label="Cerrar"
              onClick={onCerrar}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-linea bg-superficie hover:bg-fondo"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <h2 id={tituloId} className="mt-1.5 mb-1.5 font-serif text-2xl leading-tight font-semibold sm:text-[28px]">
            {f.nombre}
          </h2>
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-tinta-3">
            <span className={`border px-2.5 py-0.5 text-xs font-semibold ${estado.clases.insignia}`}>
              {estado.etiqueta}
            </span>
            Zona {f.zona} · Clave {f.clave}
          </div>
        </div>

        <dl className="grid grid-cols-3 border-b border-linea-suave px-5 py-4 sm:px-6">
          {[
            ["Lotes", formatearNumero(f.lotes)],
            ["Superficie", `${f.superficieHa} ha`],
            ["Alta", String(f.anioAlta)],
          ].map(([k, v], i) => (
            <div key={k} className={i > 0 ? "border-l border-linea-suave pl-3.5" : ""}>
              <dt className="text-[11px] tracking-[0.08em] text-tinta-4 uppercase">{k}</dt>
              <dd className="font-serif text-xl font-semibold sm:text-2xl">{v}</dd>
            </div>
          ))}
        </dl>

        <section className="px-5 py-4 sm:px-6" aria-labelledby={`${tituloId}-avance`}>
          <h3 id={`${tituloId}-avance`} className="mb-3.5 font-serif text-[17px] font-semibold text-titulo">
            Avance del proceso
          </h3>
          <div className="relative">
            <div className="absolute top-[13px] right-[16.66%] left-[16.66%] h-0.5 bg-linea" aria-hidden="true">
              <div className="h-0.5 bg-azul-700" style={{ width: `${paso * 50}%` }} />
            </div>
            <ol className="relative grid grid-cols-3">
              {ORDEN_ESTADOS.map((e, i) => {
                const hecho = i <= paso;
                return (
                  <li key={e} className="flex flex-col items-center gap-1.5 text-center" aria-current={i === paso ? "step" : undefined}>
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-semibold ${
                        hecho ? "border-azul-700 bg-azul-700 text-white" : "border-campo bg-superficie text-tinta-3"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`text-xs ${hecho ? "text-tinta" : "text-tinta-3"} ${i === paso ? "font-semibold" : ""}`}>
                      {ESTADOS[e].etiqueta}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <p className="mt-3 text-xs text-tinta-3">
            Último cambio de estado: {formatearFecha(f.ultimoCambioEstado)}
          </p>
        </section>

        <dl className="grid grid-cols-[120px_1fr] gap-x-3 gap-y-2.5 border-t border-linea-suave px-5 py-4 text-sm sm:grid-cols-[130px_1fr] sm:px-6">
          <dt className="text-tinta-4">Desarrollador</dt>
          <dd>{f.desarrollador ?? "No disponible"}</dd>
          <dt className="text-tinta-4">Acceso</dt>
          <dd className="tabular-nums">
            {f.ubicacion.lat.toFixed(5)}, {f.ubicacion.lng.toFixed(5)}
          </dd>
          <dt className="text-tinta-4">Zona</dt>
          <dd>{f.zona}</dd>
        </dl>

        <div className="px-5 pb-4 sm:px-6">
          {autenticado ? (
            // Se llenará con los documentos permitidos para el rol (URLs temporales desde el servidor)
            <p className="border border-linea-suave bg-fondo-suave p-4 text-sm text-tinta-3">
              Los documentos se cargarán desde el visor protegido.
            </p>
          ) : (
            <div className="flex items-start gap-3 border border-linea-suave bg-fondo-suave p-4">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-acento" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <div className="flex-1">
                <p className="text-sm font-semibold">Planos y documentos técnicos</p>
                <p className="mt-0.5 mb-2.5 text-sm text-tinta-3">Disponibles solo para usuarios autorizados.</p>
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center rounded border border-acento bg-superficie px-3.5 text-sm font-semibold text-acento hover:bg-seleccion"
                >
                  Iniciar sesión
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 mt-auto flex gap-2.5 border-t border-linea-suave bg-fondo-suave px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          <a
            href={comoLlegar}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center rounded border border-acento bg-superficie text-sm font-semibold text-acento hover:bg-seleccion"
          >
            Cómo llegar
          </a>
          <Link
            href={`/fraccionamientos/${encodeURIComponent(f.id)}`}
            className="flex h-11 flex-1 items-center justify-center rounded bg-azul-700 text-sm font-semibold text-white hover:bg-azul-950"
          >
            Ver ficha completa
          </Link>
        </div>
      </div>
    </>
  );
}
