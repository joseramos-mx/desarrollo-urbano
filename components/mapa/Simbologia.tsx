import { ESTADOS, ORDEN_ESTADOS } from "@/lib/fraccionamientos/estados";
import type { VistaMapa } from "./tipos";

export default function Simbologia({ vista }: { vista: VistaMapa }) {
  return (
    <div className="flex flex-col gap-1.5 border border-linea border-t-[3px] border-t-acento bg-superficie px-3.5 py-3 text-xs shadow-sm sm:min-w-[170px]">
      <p className="font-serif text-sm font-semibold text-titulo">Simbología</p>
      {ORDEN_ESTADOS.map((e) => (
        <p key={e} className="flex items-center gap-2">
          <span className={`h-3 w-3 ${ESTADOS[e].clases.muestra}`} aria-hidden="true" />
          {ESTADOS[e].etiqueta}
        </p>
      ))}
      {vista === "burbujas" && <p className="mt-0.5 text-tinta-3">Tamaño = número de lotes</p>}
    </div>
  );
}
