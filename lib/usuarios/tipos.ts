export type RolUsuario = "visualizacion" | "carga" | "administrador";

export type EventoActividad = {
  fecha: string; // ISO con hora, ej. "2026-11-28T10:42"
  accion: string;
  detalle?: string;
};

export interface UsuarioAdmin {
  id: string;
  nombre: string;
  correo: string;
  rol: RolUsuario;
  activo: boolean;
  creado: string; // AAAA-MM-DD
  ultimoAcceso: string | null; // ISO con hora
  actividad: EventoActividad[];
}

export const ROLES: Record<RolUsuario, { etiqueta: string; descripcion: string }> = {
  visualizacion: { etiqueta: "Visualización", descripcion: "Consulta documentos e información técnica. No puede modificar." },
  carga: { etiqueta: "Carga / operación", descripcion: "Da de alta fraccionamientos, carga documentos e importa Excel." },
  administrador: { etiqueta: "Administrador", descripcion: "Administración completa, incluida la gestión de usuarios." },
};

export const ORDEN_ROLES: RolUsuario[] = ["visualizacion", "carga", "administrador"];
