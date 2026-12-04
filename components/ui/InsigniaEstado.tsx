import { ESTADOS } from "@/lib/fraccionamientos/estados";
import type { EstadoFraccionamiento } from "@/lib/fraccionamientos/tipos";

export default function InsigniaEstado({ estado }: { estado: EstadoFraccionamiento }) {
  const e = ESTADOS[estado];
  return (
    <span className={`inline-block border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${e.clases.insignia}`}>
      {e.etiqueta}
    </span>
  );
}
