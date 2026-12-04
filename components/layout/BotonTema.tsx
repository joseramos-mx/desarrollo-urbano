"use client";

import { useTema } from "@/lib/tema/useTema";

export default function BotonTema() {
  const { tema, cambiar } = useTema();
  const oscuro = tema === "oscuro";

  return (
    <button
      type="button"
      onClick={() => cambiar(oscuro ? "claro" : "oscuro")}
      aria-label={tema === null ? "Cambiar tema" : oscuro ? "Activar tema claro" : "Activar tema oscuro"}
      title={oscuro ? "Tema claro" : "Tema oscuro"}
      className="inline-flex h-11 w-11 items-center justify-center rounded border border-linea text-titulo hover:bg-fondo-suave"
    >
      {/* Los íconos dependen de la clase .dark, así no hay parpadeo al cargar */}
      <svg className="h-5 w-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg className="hidden h-5 w-5 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
