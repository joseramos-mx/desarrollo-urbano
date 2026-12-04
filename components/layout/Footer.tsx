import Link from "next/link";
import Escudo from "./Escudo";
import { ENLACES_LEGALES, ENLACES_PRINCIPALES } from "./navegacion";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-azul-300 bg-azul-950 text-[#dce6f4]">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-8 grid-cols-2 sm:px-8 md:grid-cols-3">
        <div className="col-span-2 flex items-start gap-3 md:col-span-1">
          <Escudo className="h-11 w-9 shrink-0" />
          <div>
            <p className="font-serif text-lg font-semibold text-white">Desarrollo Urbano</p>
            <p className="mt-1 text-sm">Dirección de Desarrollo Urbano · [Gobierno Municipal]</p>
          </div>
        </div>

        <nav aria-label="Secciones">
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-white uppercase">Secciones</p>
          <ul className="space-y-1 text-sm">
            {ENLACES_PRINCIPALES.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-9 items-center hover:text-white hover:underline">
                  {e.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Información legal">
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-white uppercase">Información</p>
          <ul className="space-y-1 text-sm">
            {ENLACES_LEGALES.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-9 items-center hover:text-white hover:underline">
                  {e.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-[1600px] px-4 py-4 text-xs sm:px-8">
          © [Gobierno Municipal]. Información con fines de consulta pública.
        </p>
      </div>
    </footer>
  );
}
