import type { Coordenada } from "@/lib/fraccionamientos/tipos";

/** Centro inicial del mapa. Ajustar al municipio. */
export const CENTRO_MUNICIPIO: Coordenada = { lat: 19.4326, lng: -99.1332 };
export const ZOOM_INICIAL = 13;

export const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
/** Map ID de Google Cloud: requerido para los marcadores avanzados */
export const GOOGLE_MAPS_MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID ?? "DEMO_MAP_ID";
