"use client";

import type { UsuarioAdmin } from "@/lib/usuarios/tipos";
import Modal from "./Modal";

type Props = { usuario: UsuarioAdmin; onConfirmar: () => void; onCerrar: () => void };

export default function ModalCambioEstado({ usuario, onConfirmar, onCerrar }: Props) {
  const desactivar = usuario.activo;
  return (
    <Modal titulo={desactivar ? "Desactivar usuario" : "Reactivar usuario"} onCerrar={onCerrar}>
      <div className="flex flex-col gap-4 px-5 py-5 text-sm sm:px-6">
        <p>
          {desactivar ? "¿Desactivar el acceso de " : "¿Reactivar el acceso de "}
          <strong>{usuario.nombre}</strong> ({usuario.correo})?
        </p>
        <ul className="list-disc space-y-1 pl-5 text-tinta-3">
          {desactivar ? (
            <>
              <li>Cerrará sus sesiones y no podrá volver a iniciar sesión.</li>
              <li>Su cuenta y todo su historial se conservan para la auditoría.</li>
              <li>Podrás reactivarla cuando sea necesario.</li>
            </>
          ) : (
            <>
              <li>Podrá iniciar sesión de nuevo con su rol actual.</li>
              <li>El cambio quedará registrado en la auditoría.</li>
            </>
          )}
        </ul>
        <div className="mt-1 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onCerrar} className="h-12 rounded border border-linea px-6 font-semibold text-acento hover:bg-fondo-suave">
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            className={`h-12 rounded px-6 font-semibold text-white ${desactivar ? "bg-[#b42318] hover:bg-[#8f1c13]" : "bg-azul-700 hover:bg-azul-950"}`}
          >
            {desactivar ? "Sí, desactivar" : "Sí, reactivar"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
