import type { Metadata } from "next";
import Link from "next/link";
import FormularioLogin from "@/components/auth/FormularioLogin";
import Escudo from "@/components/layout/Escudo";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description: "Acceso para personal autorizado al registro de fraccionamientos.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8 sm:py-14">
      <div className="grid w-full max-w-[1040px] overflow-hidden border border-linea bg-superficie shadow-[0_10px_40px_rgba(10,30,60,.10)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Panel institucional (solo escritorio) */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-azul-950 p-10 text-[#dce6f4] lg:flex">
          <Patron />
          <div className="relative">
            <Escudo className="h-[60px] w-[51px]" />
            <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-azul-300 uppercase">
              Dirección de Desarrollo Urbano
            </p>
            <h2 className="mt-2 font-serif text-[32px] leading-tight font-semibold text-white">
              Registro de fraccionamientos
            </h2>
            <div className="mt-4 h-[3px] w-14 bg-azul-300" aria-hidden="true" />
            {/* <p className="mt-5 max-w-[360px] text-[15px] leading-relaxed">
              subtitulo
            </p> */}
          </div>


        </aside>

        {/* Formulario */}
        <section className="flex flex-col px-6 py-8 sm:px-12 sm:py-12" aria-labelledby="titulo-login">
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <Escudo className="h-11 w-9" />
            <span className="text-xs font-semibold tracking-[0.1em] text-tinta-3 uppercase">
              Desarrollo Urbano
            </span>
          </div>

          <p className="text-[11px] font-bold tracking-[0.12em] text-acento uppercase">Acceso restringido</p>
          <h1 id="titulo-login" className="mt-1.5 font-serif text-[28px] leading-tight font-semibold sm:text-[32px]">
            Iniciar sesión
          </h1>
          {/* <p className="mt-2 text-sm text-tinta-3">
            Ingresa con el correo y la contraseña que te asignó la Dirección.
          </p> */}

          <FormularioLogin />

          <div className="mt-8 border-t border-linea-suave pt-5 text-sm text-tinta-3">
            {/* <p>
              ¿No tienes cuenta? Las cuentas las crea el administrador del sistema; solicítala en la
              Dirección de Desarrollo Urbano.
            </p> */}
            <Link
              href="/"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-acento hover:underline"
            >
              <span aria-hidden="true">←</span> Volver a la consulta pública
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

/** Trazo urbano decorativo de fondo (manzanas y calles). */
function Patron() {
  return (
    <svg
      className="pointer-events-none absolute -right-24 -bottom-24 h-[420px] w-[420px] opacity-[0.07]"
      viewBox="0 0 200 200"
      fill="none"
      stroke="#cfe0f5"
      strokeWidth="1"
      aria-hidden="true"
    >
      <path d="M20 40 L90 30 L95 90 L25 100 Z" />
      <path d="M110 28 L180 22 L185 80 L112 88 Z" />
      <path d="M28 120 L96 110 L100 175 L32 182 Z" />
      <path d="M115 105 L188 98 L192 170 L118 178 Z" />
      <path d="M0 105 C60 95 140 110 200 92" strokeWidth="4" />
      <path d="M104 0 C100 70 108 130 102 200" strokeWidth="3" />
    </svg>
  );
}
