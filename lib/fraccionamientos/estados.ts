import type { EstadoFraccionamiento } from "./tipos";

type InfoEstado = {
  etiqueta: string;
  orden: number;
  /** Color sólido para el mapa (polígonos y burbujas) */
  color: string;
  /** Versión más clara para el mapa en tema oscuro */
  colorOscuro: string;
  /** Clases de Tailwind (cadenas completas para que Tailwind las detecte) */
  clases: { muestra: string; insignia: string };
};

export const ESTADOS: Record<EstadoFraccionamiento, InfoEstado> = {
  subido: {
    etiqueta: "Subido",
    orden: 0,
    color: "#64748b",
    colorOscuro: "#8d9bb0",
    clases: {
      muestra: "bg-subido",
      insignia: "bg-subido-fondo text-subido-tinta border-subido",
    },
  },
  en_proceso: {
    etiqueta: "En proceso",
    orden: 1,
    color: "#b7791f",
    colorOscuro: "#d39a45",
    clases: {
      muestra: "bg-proceso",
      insignia: "bg-proceso-fondo text-proceso-tinta border-proceso",
    },
  },
  municipalizado: {
    etiqueta: "Municipalizado",
    orden: 2,
    color: "#235b4e",
    colorOscuro: "#4aa88f",
    clases: {
      muestra: "bg-municipalizado",
      insignia: "bg-municipalizado-fondo text-municipalizado-tinta border-municipalizado",
    },
  },
};

export const ORDEN_ESTADOS: EstadoFraccionamiento[] = ["subido", "en_proceso", "municipalizado"];
