import type { UsuarioAdmin } from "./tipos";

export const USUARIOS_EJEMPLO: UsuarioAdmin[] = [
  { id: "u1", nombre: "Mariana Ríos Herrera", correo: "mariana.rios@dominio.gob.mx", rol: "administrador", activo: true, creado: "2025-02-10", ultimoAcceso: "2026-12-01T09:12",
    actividad: [
      { fecha: "2026-12-01T09:12", accion: "Inicio de sesión" },
      { fecha: "2026-11-30T16:40", accion: "Creó usuario", detalle: "Luis Ortega Vega (Carga / operación)" },
      { fecha: "2026-11-28T11:05", accion: "Desactivó usuario", detalle: "Pedro Salas Mena" },
    ] },
  { id: "u2", nombre: "Luis Ortega Vega", correo: "luis.ortega@dominio.gob.mx", rol: "carga", activo: true, creado: "2026-11-30", ultimoAcceso: "2026-12-01T08:30",
    actividad: [
      { fecha: "2026-12-01T08:30", accion: "Importó Excel", detalle: "12 nuevos, 3 actualizados" },
      { fecha: "2026-12-01T08:21", accion: "Inicio de sesión" },
    ] },
  { id: "u3", nombre: "Andrea Campos Duarte", correo: "andrea.campos@dominio.gob.mx", rol: "carga", activo: true, creado: "2025-06-03", ultimoAcceso: "2026-11-27T13:50",
    actividad: [
      { fecha: "2026-11-27T13:50", accion: "Cambió estado", detalle: "Villas del Río: Subido → En proceso" },
      { fecha: "2026-11-27T13:42", accion: "Subió documento", detalle: "Plano de lotificación.pdf" },
    ] },
  { id: "u4", nombre: "Roberto Núñez Ibarra", correo: "roberto.nunez@dominio.gob.mx", rol: "visualizacion", activo: true, creado: "2025-09-18", ultimoAcceso: "2026-11-25T10:02",
    actividad: [
      { fecha: "2026-11-25T10:08", accion: "Consultó documento", detalle: "Memoria descriptiva – Los Encinos" },
      { fecha: "2026-11-25T10:02", accion: "Inicio de sesión" },
    ] },
  { id: "u5", nombre: "Pedro Salas Mena", correo: "pedro.salas@dominio.gob.mx", rol: "carga", activo: false, creado: "2025-03-21", ultimoAcceso: "2026-10-14T17:20",
    actividad: [
      { fecha: "2026-11-28T11:05", accion: "Cuenta desactivada", detalle: "Por Mariana Ríos Herrera" },
      { fecha: "2026-10-14T17:20", accion: "Modificó fraccionamiento", detalle: "Bosques del Valle: superficie" },
    ] },
  { id: "u6", nombre: "Karla Medina Soto", correo: "karla.medina@dominio.gob.mx", rol: "visualizacion", activo: false, creado: "2025-11-05", ultimoAcceso: null, actividad: [] },
];
