"use client";

import { useMemo, useState } from "react";
import { normalizar } from "@/lib/fraccionamientos/filtros";
import { formatearFecha, formatearFechaHora } from "@/lib/formato";
import { ORDEN_ROLES, ROLES, type UsuarioAdmin } from "@/lib/usuarios/tipos";
import ModalCambioEstado from "./ModalCambioEstado";
import ModalNuevoUsuario from "./ModalNuevoUsuario";
import PanelActividad from "./PanelActividad";

type FiltroEstado = "todos" | "activos" | "inactivos";

const campo =
  "h-11 w-full rounded border border-campo bg-superficie text-sm text-tinta outline-none focus:border-acento focus:ring-2 focus:ring-seleccion";

/**
 * Solo diseño: los cambios viven en memoria del navegador para mostrar cómo se ve cada estado.
 * Pendiente: Server Actions con Supabase (desactivar/reactivar, invitar) y registro en auditoría.
 * Los usuarios no se editan ni se eliminan: solo se desactivan.
 */
export default function PanelUsuarios({ inicial }: { inicial: UsuarioAdmin[] }) {
  const [usuarios, setUsuarios] = useState(inicial);
  const [q, setQ] = useState("");
  const [rol, setRol] = useState("");
  const [estado, setEstado] = useState<FiltroEstado>("todos");
  const [nuevo, setNuevo] = useState(false);
  const [cambiando, setCambiando] = useState<string | null>(null);
  const [viendo, setViendo] = useState<string | null>(null);

  const visibles = useMemo(() => {
    const t = normalizar(q);
    return usuarios.filter(
      (u) =>
        (!t || normalizar(u.nombre).includes(t) || normalizar(u.correo).includes(t)) &&
        (!rol || u.rol === rol) &&
        (estado === "todos" || (estado === "activos") === u.activo),
    );
  }, [usuarios, q, rol, estado]);

  const nActivos = usuarios.filter((u) => u.activo).length;
  const usuarioCambio = usuarios.find((u) => u.id === cambiando) ?? null;
  const usuarioVer = usuarios.find((u) => u.id === viendo) ?? null;

  const confirmarCambio = () => {
    setUsuarios((lista) => lista.map((u) => (u.id === cambiando ? { ...u, activo: !u.activo } : u)));
    setCambiando(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-4 pb-10 sm:px-8">
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Usuarios", usuarios.length],
          ["Activos", nActivos],
          ["Desactivados", usuarios.length - nActivos],
        ].map(([k, v]) => (
          <div key={k} className="border border-linea border-t-[3px] border-t-linea-suave bg-superficie px-3 py-3 sm:px-4">
            <p className="text-[11px] font-semibold tracking-[0.06em] text-tinta-3 uppercase sm:text-xs">{k}</p>
            <p className="font-serif text-2xl font-semibold sm:text-[28px]">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 border border-linea bg-superficie p-4 sm:p-5 lg:flex-row lg:items-end">
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="u-q" className="text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase">Buscar</label>
          <input id="u-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} maxLength={100} autoComplete="off" placeholder="Nombre o correo" className={`${campo} px-3`} />
        </div>
        <div className="flex flex-col gap-1.5 lg:w-52">
          <label htmlFor="u-rol" className="text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase">Rol</label>
          <select id="u-rol" value={rol} onChange={(e) => setRol(e.target.value)} className={`${campo} px-2.5`}>
            <option value="">Todos los roles</option>
            {ORDEN_ROLES.map((r) => <option key={r} value={r}>{ROLES[r].etiqueta}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5 lg:w-48">
          <label htmlFor="u-est" className="text-xs font-semibold tracking-[0.06em] text-tinta-2 uppercase">Estado</label>
          <select id="u-est" value={estado} onChange={(e) => setEstado(e.target.value as FiltroEstado)} className={`${campo} px-2.5`}>
            <option value="todos">Todos</option>
            <option value="activos">Activos</option>
            <option value="inactivos">Desactivados</option>
          </select>
        </div>
        <button type="button" onClick={() => setNuevo(true)} className="inline-flex h-11 items-center justify-center gap-2 rounded bg-azul-700 px-5 text-sm font-semibold text-white hover:bg-azul-950">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Añadir usuario
        </button>
      </div>

      {visibles.length === 0 ? (
        <p className="border border-linea bg-superficie px-6 py-12 text-center text-sm text-tinta-3">Ningún usuario coincide con los filtros.</p>
      ) : (
        <>
          {/* Escritorio: tabla */}
          <div className="hidden overflow-x-auto border border-linea bg-superficie md:block">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Usuarios del sistema</caption>
              <thead className="border-b-2 border-azul-700 bg-fondo-suave text-left">
                <tr>
                  {["Usuario", "Rol", "Estado", "Alta", "Último acceso"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-xs font-semibold tracking-[0.06em] whitespace-nowrap text-tinta-2 uppercase">{h}</th>
                  ))}
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Acciones</span></th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((u) => (
                  <tr key={u.id} className={`border-b border-linea-suave last:border-0 hover:bg-fondo-suave ${u.activo ? "" : "text-tinta-3"}`}>
                    <th scope="row" className="px-4 py-3 text-left font-normal">
                      <span className="block font-semibold">{u.nombre}</span>
                      <span className="block text-xs text-tinta-3">{u.correo}</span>
                    </th>
                    <td className="px-4 py-3">{ROLES[u.rol].etiqueta}</td>
                    <td className="px-4 py-3"><Insignia activo={u.activo} /></td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">{formatearFecha(u.creado)}</td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">{u.ultimoAcceso ? formatearFechaHora(u.ultimoAcceso) : "Nunca"}</td>
                    <td className="px-4 py-2">
                      <div className="flex justify-end gap-2">
                        <BotonActividad u={u} onClick={() => setViendo(u.id)} />
                        <BotonEstado u={u} onClick={() => setCambiando(u.id)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Celular: tarjetas */}
          <ul className="flex flex-col gap-3 md:hidden">
            {visibles.map((u) => (
              <li key={u.id} className={`border border-linea border-l-[3px] bg-superficie p-4 ${u.activo ? "border-l-azul-700" : "border-l-campo"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-serif text-lg leading-tight font-semibold">{u.nombre}</h2>
                    <p className="mt-0.5 text-xs break-all text-tinta-3">{u.correo}</p>
                  </div>
                  <Insignia activo={u.activo} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 border-y border-linea-suave py-2.5 text-sm">
                  <div><dt className="text-[11px] tracking-[0.06em] text-tinta-4 uppercase">Rol</dt><dd className="font-semibold">{ROLES[u.rol].etiqueta}</dd></div>
                  <div><dt className="text-[11px] tracking-[0.06em] text-tinta-4 uppercase">Último acceso</dt><dd className="font-semibold tabular-nums">{u.ultimoAcceso ? formatearFechaHora(u.ultimoAcceso) : "Nunca"}</dd></div>
                </dl>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <BotonActividad u={u} onClick={() => setViendo(u.id)} grande />
                  <BotonEstado u={u} onClick={() => setCambiando(u.id)} grande />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {nuevo && <ModalNuevoUsuario onCerrar={() => setNuevo(false)} />}
      {usuarioCambio && <ModalCambioEstado usuario={usuarioCambio} onConfirmar={confirmarCambio} onCerrar={() => setCambiando(null)} />}
      {usuarioVer && <PanelActividad usuario={usuarioVer} onCerrar={() => setViendo(null)} />}
    </div>
  );
}

function Insignia({ activo }: { activo: boolean }) {
  return (
    <span className={`inline-block border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${
      activo ? "border-municipalizado bg-municipalizado-fondo text-municipalizado-tinta" : "border-subido bg-subido-fondo text-subido-tinta"
    }`}>
      {activo ? "Activo" : "Desactivado"}
    </span>
  );
}

function BotonActividad({ u, onClick, grande }: { u: UsuarioAdmin; onClick: () => void; grande?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Ver actividad de ${u.nombre}`}
      className={`inline-flex items-center justify-center rounded border border-linea px-3 text-[13px] font-semibold whitespace-nowrap text-acento hover:bg-seleccion ${grande ? "h-11" : "h-9"}`}>
      Ver actividad
    </button>
  );
}

function BotonEstado({ u, onClick, grande }: { u: UsuarioAdmin; onClick: () => void; grande?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={`${u.activo ? "Desactivar" : "Reactivar"} a ${u.nombre}`}
      className={`inline-flex items-center justify-center rounded border px-3 text-[13px] font-semibold whitespace-nowrap ${grande ? "h-11" : "h-9"} ${
        u.activo
          ? "border-[#b42318] text-[#b42318] hover:bg-[#fdf1f0] dark:border-[#f07a6e] dark:text-[#f07a6e] dark:hover:bg-[#2a1513]"
          : "border-acento text-acento hover:bg-seleccion"
      }`}>
      {u.activo ? "Desactivar" : "Reactivar"}
    </button>
  );
}
