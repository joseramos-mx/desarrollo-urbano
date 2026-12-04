"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BotonTema from "./BotonTema";
import Escudo from "./Escudo";
import { ENLACES_PRINCIPALES } from "./navegacion";

export default function Navbar() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  // Cerrar el menú móvil al cambiar de ruta
  const [rutaAnterior, setRutaAnterior] = useState(pathname);
  if (pathname !== rutaAnterior) {
    setRutaAnterior(pathname);
    setAbierto(false);
  }

  // Cerrar con Escape
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto]);

  const esActivo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-azul-300 bg-superficie">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3 sm:gap-4" aria-label="Desarrollo Urbano, inicio">
          <Escudo className="h-11 w-9 shrink-0 sm:h-[52px] sm:w-11" />
          <span className="border-l border-linea pl-3 sm:pl-4">
            <span className="block font-serif text-lg leading-tight font-semibold text-titulo sm:text-[22px]">
              Desarrollo Urbano
            </span>
            <span className="mt-0.5 hidden text-[11px] tracking-[0.08em] text-tinta-4 uppercase sm:block">
              Registro público de fraccionamientos
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Escritorio */}
          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {ENLACES_PRINCIPALES.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                aria-current={esActivo(e.href) ? "page" : undefined}
                className={
                  esActivo(e.href)
                    ? "border-b-2 border-acento px-4 py-3 text-sm font-semibold text-acento"
                    : "border-b-2 border-transparent px-4 py-3 text-sm text-tinta-2 hover:text-acento"
                }
              >
                {e.etiqueta}
              </Link>
            ))}
            <Link
              href="/login"
              className="mx-2 inline-flex h-11 items-center rounded bg-azul-700 px-5 text-sm font-semibold text-white hover:bg-azul-950"
            >
              Iniciar sesión
            </Link>
          </nav>

          <BotonTema />

          {/* Botón de menú móvil */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-linea text-titulo md:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <nav
        id="menu-movil"
        aria-label="Principal"
        hidden={!abierto}
        className="border-t border-linea-suave bg-superficie px-4 pb-4 md:hidden"
      >
        <ul className="flex flex-col">
          {ENLACES_PRINCIPALES.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                aria-current={esActivo(e.href) ? "page" : undefined}
                className={
                  esActivo(e.href)
                    ? "flex min-h-12 items-center border-l-[3px] border-acento bg-seleccion px-4 font-semibold text-acento"
                    : "flex min-h-12 items-center border-l-[3px] border-transparent px-4 text-tinta-2"
                }
              >
                {e.etiqueta}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/login"
          className="mt-3 flex h-12 items-center justify-center rounded bg-azul-700 font-semibold text-white"
        >
          Iniciar sesión
        </Link>
      </nav>
    </header>
  );
}
