"use client";

import { ROLES, type UsuarioAdmin } from "@/lib/usuarios/tipos";
import { formatearFechaHora } from "@/lib/formato";
import Modal from "./Modal";

export default function PanelActividad({ usuario, onCerrar }: { usuario: UsuarioAdmin; onCerrar: () => void }) {
  return (
    <Modal variante="lateral" titulo={usuario.nombre} descripcion={`${usuario.correo} · ${ROLES[usuario.rol].etiqueta}`} onCerrar={onCerrar}>
      <div className="px-5 py-5 sm:px-6">
        <h3 className="font-serif text-[17px] font-semibold text-titulo">Historial de actividad</h3>
        <p className="mt-0.5 mb-4 text-xs text-tinta-3">Registro de solo lectura. Lo más reciente primero.</p>
        {usuario.actividad.length === 0 ? (
          <p className="border border-linea-suave bg-fondo-suave p-4 text-sm text-tinta-3">Sin actividad registrada.</p>
        ) : (
          <ol className="relative ml-1.5 border-l border-linea">
            {usuario.actividad.map((e, i) => (
              <li key={i} className="relative pb-5 pl-5 last:pb-0">
                <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-azul-700" aria-hidden="true" />
                <p className="text-sm font-semibold">{e.accion}</p>
                {e.detalle && <p className="text-sm text-tinta-3">{e.detalle}</p>}
                <p className="mt-0.5 text-xs text-tinta-4 tabular-nums">{formatearFechaHora(e.fecha)}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Modal>
  );
}
