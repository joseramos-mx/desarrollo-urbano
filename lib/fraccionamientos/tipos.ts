export type EstadoFraccionamiento = "subido" | "en_proceso" | "municipalizado";

export type Coordenada = { lat: number; lng: number };

/**
 * Datos de un fraccionamiento que se pueden mostrar al público general.
 * Todo lo que no esté aquí (documentos, datos técnicos, notas internas)
 * solo se envía al navegador cuando el usuario tiene permiso.
 */
export interface FraccionamientoPublico {
  id: string;
  clave: string;
  nombre: string;
  estado: EstadoFraccionamiento;
  zona: string;
  /** Coordenada del acceso principal */
  ubicacion: Coordenada;
  /** Polígono del terreno; null si solo se registró la coordenada */
  poligono: Coordenada[] | null;
  lotes: number;
  superficieHa: number;
  anioAlta: number;
  /** Fecha ISO (AAAA-MM-DD) del último cambio de estado */
  ultimoCambioEstado: string;
  desarrollador: string | null;
}
