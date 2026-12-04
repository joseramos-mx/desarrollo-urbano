import { CENTRO_MUNICIPIO } from "@/lib/mapa/config";
import type { Coordenada, FraccionamientoPublico } from "./tipos";

/** Polígono irregular de 4 vértices alrededor de un punto (solo para datos de ejemplo). */
function poligono(c: Coordenada, dLat: number, dLng: number): Coordenada[] {
  return [
    { lat: c.lat + dLat, lng: c.lng - dLng },
    { lat: c.lat + dLat * 1.1, lng: c.lng + dLng * 0.9 },
    { lat: c.lat - dLat * 0.9, lng: c.lng + dLng * 1.05 },
    { lat: c.lat - dLat * 1.05, lng: c.lng - dLng * 0.85 },
  ];
}

const punto = (dLat: number, dLng: number): Coordenada => ({
  lat: CENTRO_MUNICIPIO.lat + dLat,
  lng: CENTRO_MUNICIPIO.lng + dLng,
});

type Semilla = Omit<FraccionamientoPublico, "ubicacion" | "poligono"> & {
  d: [number, number];
  tam: [number, number];
};

const SEMILLAS: Semilla[] = [
  { id: "1", clave: "FR-0001", nombre: "Los Encinos", estado: "municipalizado", zona: "Norte", lotes: 320, superficieHa: 18.4, anioAlta: 2019, ultimoCambioEstado: "2024-03-12", desarrollador: null, d: [0.03, -0.035], tam: [0.006, 0.008] },
  { id: "2", clave: "FR-0002", nombre: "Villas del Río", estado: "en_proceso", zona: "Centro", lotes: 210, superficieHa: 11.2, anioAlta: 2022, ultimoCambioEstado: "2026-09-04", desarrollador: null, d: [0.008, 0.002], tam: [0.005, 0.007] },
  { id: "3", clave: "FR-0003", nombre: "Real de San Pedro", estado: "subido", zona: "Norte", lotes: 140, superficieHa: 7.9, anioAlta: 2026, ultimoCambioEstado: "2026-11-18", desarrollador: null, d: [0.032, 0.03], tam: [0.004, 0.006] },
  { id: "4", clave: "FR-0004", nombre: "Paseo de las Lomas", estado: "municipalizado", zona: "Poniente", lotes: 410, superficieHa: 22.6, anioAlta: 2017, ultimoCambioEstado: "2023-06-30", desarrollador: null, d: [-0.012, -0.03], tam: [0.007, 0.008] },
  { id: "5", clave: "FR-0005", nombre: "Bosques del Valle", estado: "en_proceso", zona: "Sur", lotes: 260, superficieHa: 14.0, anioAlta: 2023, ultimoCambioEstado: "2026-10-21", desarrollador: null, d: [-0.015, 0.016], tam: [0.006, 0.008] },
  { id: "6", clave: "FR-0006", nombre: "Hacienda Santa Fe", estado: "subido", zona: "Oriente", lotes: 120, superficieHa: 6.5, anioAlta: 2026, ultimoCambioEstado: "2026-11-09", desarrollador: null, d: [-0.006, 0.042], tam: [0.004, 0.006] },
  { id: "7", clave: "FR-0007", nombre: "Jardines del Sur", estado: "en_proceso", zona: "Sur", lotes: 180, superficieHa: 9.8, anioAlta: 2024, ultimoCambioEstado: "2026-08-15", desarrollador: null, d: [-0.032, -0.004], tam: [0.005, 0.007] },
  { id: "8", clave: "FR-0008", nombre: "Mirador Poniente", estado: "municipalizado", zona: "Poniente", lotes: 230, superficieHa: 12.1, anioAlta: 2018, ultimoCambioEstado: "2022-02-02", desarrollador: null, d: [0.01, -0.052], tam: [0.005, 0.006] },
];

export const FRACCIONAMIENTOS_EJEMPLO: FraccionamientoPublico[] = SEMILLAS.map(
  ({ d, tam, ...resto }) => {
    const ubicacion = punto(d[0], d[1]);
    return { ...resto, ubicacion, poligono: poligono(ubicacion, tam[0], tam[1]) };
  },
);
