"use client";

import { useEffect, useMemo } from "react";
import { AdvancedMarker, APIProvider, ColorScheme, Map, Polygon, useMap } from "@vis.gl/react-google-maps";
import { useTema } from "@/lib/tema/useTema";
import { ESTADOS } from "@/lib/fraccionamientos/estados";
import type { FraccionamientoPublico } from "@/lib/fraccionamientos/tipos";
import {
  CENTRO_MUNICIPIO,
  GOOGLE_MAPS_API_KEY,
  GOOGLE_MAPS_MAP_ID,
  ZOOM_INICIAL,
} from "@/lib/mapa/config";
import type { VistaMapa } from "./tipos";

type Props = {
  items: FraccionamientoPublico[];
  vista: VistaMapa;
  seleccionadoId: string | null;
  onSeleccionar: (id: string) => void;
};

export default function MapaGoogle(props: Props) {
  const { tema } = useTema();

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-mapa p-6 text-center text-sm text-tinta-3">
        Falta configurar NEXT_PUBLIC_GOOGLE_MAPS_API_KEY para mostrar el mapa.
      </div>
    );
  }

  // Esperar a conocer el tema: el esquema de color del mapa solo se fija al crearlo
  if (tema === null) return <div className="h-full w-full bg-mapa" />;

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="es" region="MX">
      <Map
        key={tema}
        colorScheme={tema === "oscuro" ? ColorScheme.DARK : ColorScheme.LIGHT}
        mapId={GOOGLE_MAPS_MAP_ID}
        defaultCenter={CENTRO_MUNICIPIO}
        defaultZoom={ZOOM_INICIAL}
        gestureHandling="cooperative"
        disableDefaultUI
        zoomControl
        fullscreenControl={false}
        clickableIcons={false}
        className="h-full w-full"
      >
        <Capas {...props} oscuro={tema === "oscuro"} />
        <AjustarVista items={props.items} seleccionadoId={props.seleccionadoId} />
      </Map>
    </APIProvider>
  );
}

function Capas({ items, vista, seleccionadoId, onSeleccionar, oscuro }: Props & { oscuro: boolean }) {
  const colorDe = (f: FraccionamientoPublico) => (oscuro ? ESTADOS[f.estado].colorOscuro : ESTADOS[f.estado].color);

  return (
    <>
      {vista === "poligonos" &&
        items.map((f) =>
          f.poligono ? (
            <Polygon
              key={`p-${f.id}`}
              paths={f.poligono}
              fillColor={colorDe(f)}
              fillOpacity={f.id === seleccionadoId ? 0.45 : 0.25}
              strokeColor={colorDe(f)}
              strokeWeight={f.id === seleccionadoId ? 4 : 2}
              onClick={() => onSeleccionar(f.id)}
            />
          ) : null,
        )}

      {items.map((f) => {
        const activo = f.id === seleccionadoId;
        const color = colorDe(f);
        const anillo = activo ? "0 0 0 3px #fff, 0 0 0 6px #0a4fa0" : "0 1px 4px rgba(10,30,60,.25)";

        return (
          <AdvancedMarker
            key={`m-${f.id}`}
            position={f.ubicacion}
            anchorLeft="-50%"
            anchorTop="-50%"
            zIndex={activo ? 10 : 1}
            title={`${f.nombre}, estado ${ESTADOS[f.estado].etiqueta}`}
            onClick={() => onSeleccionar(f.id)}
          >
            {vista === "poligonos" ? (
              <span
                className="flex min-h-[30px] items-center gap-1.5 rounded-[3px] border border-linea bg-superficie/95 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-tinta"
                style={{ boxShadow: anillo }}
              >
                <span className="h-2 w-2" style={{ background: color }} aria-hidden="true" />
                {f.nombre}
              </span>
            ) : (
              <span
                className={`grid place-items-center rounded-full border-2 text-[13px] font-semibold ${oscuro ? "border-[#0b111b] text-[#0b111b]" : "border-white text-white"}`}
                style={{ width: tamBurbuja(f.lotes), height: tamBurbuja(f.lotes), background: color, boxShadow: anillo }}
              >
                {f.lotes}
              </span>
            )}
          </AdvancedMarker>
        );
      })}
    </>
  );
}

const tamBurbuja = (lotes: number) => Math.round(34 + lotes / 10);

/** Encuadra los resultados al filtrar y centra el fraccionamiento seleccionado. */
function AjustarVista({ items, seleccionadoId }: { items: FraccionamientoPublico[]; seleccionadoId: string | null }) {
  const map = useMap();
  const claveItems = useMemo(() => items.map((i) => i.id).join(","), [items]);

  useEffect(() => {
    if (!map || items.length === 0) return;
    const bounds = new google.maps.LatLngBounds();
    items.forEach((f) => (f.poligono ?? [f.ubicacion]).forEach((p) => bounds.extend(p)));
    map.fitBounds(bounds, 64);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, claveItems]);

  useEffect(() => {
    if (!map || !seleccionadoId) return;
    const f = items.find((i) => i.id === seleccionadoId);
    if (f) map.panTo(f.ubicacion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, seleccionadoId]);

  return null;
}
