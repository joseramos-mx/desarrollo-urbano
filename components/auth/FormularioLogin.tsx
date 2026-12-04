"use client";

import Link from "next/link";
import { useState } from "react";

const etiqueta = "text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase";
const campo =
  "h-12 w-full rounded border border-campo bg-superficie px-3.5 text-[15px] text-tinta outline-none placeholder:text-tinta-4 focus:border-acento focus:ring-2 focus:ring-seleccion aria-[invalid=true]:border-[#b42318]";

/**
 * Solo interfaz: todavía no envía nada.
 * Pendiente: conectar con una Server Action que use Supabase Auth
 * (validación en el servidor, rate limiting y registro del intento en auditoría).
 */
export default function FormularioLogin() {
  const [verContrasena, setVerContrasena] = useState(false);
  // Se usará para mostrar el mensaje que regrese el servidor
  const [error] = useState<string | null>(null);

  return (
    <form
      className="mt-7 flex flex-col gap-5"
      noValidate
      onSubmit={(e) => e.preventDefault()}
    >
      {error && (
        <div role="alert" className="flex gap-3 border border-[#f1c0bb] border-l-[3px] border-l-[#b42318] bg-[#fdf1f0] p-3.5 text-sm text-[#7a1a12] dark:border-[#5a2420] dark:border-l-[#f07a6e] dark:bg-[#2a1513] dark:text-[#f7c5bf]">
          <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
          {error}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="correo" className={etiqueta}>
          Correo electrónico
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={254}
          placeholder="nombre@dominio.gob.mx"
          className={campo}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="contrasena" className={etiqueta}>
            Contraseña
          </label>
          <Link href="/recuperar-contrasena" className="text-sm font-semibold text-acento hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
        <div className="relative">
          <input
            id="contrasena"
            name="contrasena"
            type={verContrasena ? "text" : "password"}
            autoComplete="current-password"
            required
            maxLength={128}
            className={`${campo} pr-12`}
          />
          <button
            type="button"
            onClick={() => setVerContrasena((v) => !v)}
            aria-label={verContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={verContrasena}
            aria-controls="contrasena"
            className="absolute top-1 right-1 grid h-10 w-10 place-items-center rounded text-tinta-3 hover:bg-fondo-suave hover:text-tinta"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {verContrasena ? (
                <>
                  <path d="M3 3l18 18" />
                  <path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-2.6 3.4M6.6 6.6C4.3 8.1 3 12 3 12s3.5 7 9 7a9 9 0 0 0 4.4-1.1" />
                  <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                </>
              ) : (
                <>
                  <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="mt-1 h-12 w-full rounded bg-azul-700 text-[15px] font-semibold text-white hover:bg-azul-950 focus-visible:ring-2 focus-visible:ring-azul-300 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Iniciar sesión
      </button>

      <p className="flex items-start gap-2 text-xs text-tinta-3">
        <svg className="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        Conexión segura. Los intentos de acceso quedan registrados.
      </p>
    </form>
  );
}
