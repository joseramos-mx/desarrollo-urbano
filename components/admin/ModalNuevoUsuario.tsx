"use client";

import { useId, useState } from "react";
import { ORDEN_ROLES, ROLES, type RolUsuario } from "@/lib/usuarios/tipos";
import Modal from "./Modal";

type Props = { onCerrar: () => void };

const etiqueta = "text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase";
const campo =
  "h-12 w-full rounded border border-campo bg-superficie px-3.5 text-[15px] text-tinta outline-none placeholder:text-tinta-4 focus:border-acento focus:ring-2 focus:ring-seleccion";

/** Solo diseño: al enviar solo cierra el modal. Pendiente: Server Action que invite al usuario. */
export default function ModalNuevoUsuario({ onCerrar }: Props) {
  const id = useId();
  const [rol, setRol] = useState<RolUsuario>("visualizacion");

  return (
    <Modal titulo="Añadir usuario" descripcion="Se enviará una invitación al correo para que defina su contraseña." onCerrar={onCerrar}>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onCerrar();
        }}
        className="flex flex-col gap-5 px-5 py-5 sm:px-6"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-n`} className={etiqueta}>Nombre completo</label>
          <input id={`${id}-n`} name="nombre" required maxLength={120} autoComplete="off" className={campo} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-c`} className={etiqueta}>Correo electrónico</label>
          <input id={`${id}-c`} name="correo" type="email" inputMode="email" required maxLength={254} autoComplete="off" placeholder="nombre@dominio.gob.mx" className={campo} />
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className={`${etiqueta} mb-1`}>Rol</legend>
          {ORDEN_ROLES.map((r) => (
            <label
              key={r}
              className={`flex cursor-pointer items-start gap-3 border p-3.5 ${
                rol === r ? "border-acento bg-seleccion" : "border-linea hover:bg-fondo-suave"
              }`}
            >
              <input type="radio" name="rol" value={r} checked={rol === r} onChange={() => setRol(r)} className="mt-1 h-4 w-4 accent-azul-700" />
              <span>
                <span className="block text-sm font-semibold">{ROLES[r].etiqueta}</span>
                <span className="block text-sm text-tinta-3">{ROLES[r].descripcion}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <p className="text-xs text-tinta-3">
          La creación quedará registrada en la auditoría. Una vez creado, el usuario no se puede editar ni eliminar; solo desactivar.
        </p>

        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onCerrar} className="h-12 rounded border border-linea px-6 text-sm font-semibold text-acento hover:bg-fondo-suave">
            Cancelar
          </button>
          <button type="submit" className="h-12 rounded bg-azul-700 px-6 text-sm font-semibold text-white hover:bg-azul-950">
            Crear y enviar invitación
          </button>
        </div>
      </form>
    </Modal>
  );
}
