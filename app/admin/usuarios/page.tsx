import type { Metadata } from "next";
import PanelUsuarios from "@/components/admin/PanelUsuarios";
import EncabezadoPagina from "@/components/ui/EncabezadoPagina";
import { USUARIOS_EJEMPLO } from "@/lib/usuarios/datos-ejemplo";

export const metadata: Metadata = {
  title: "Administración de usuarios",
  robots: { index: false, follow: false },
};

// Pendiente: verificar en el servidor que la sesión sea de un administrador antes de renderizar
export default function UsuariosAdminPage() {
  return (
    <>
      <EncabezadoPagina
        titulo="Usuarios del sistema"
        descripcion="Consulta quién tiene acceso, revisa su actividad y desactiva cuentas. Las cuentas nunca se eliminan, para conservar la auditoría."
        migas={[{ etiqueta: "Inicio", href: "/" }, { etiqueta: "Administración" }, { etiqueta: "Usuarios" }]}
      />
      <PanelUsuarios inicial={USUARIOS_EJEMPLO} />
    </>
  );
}
