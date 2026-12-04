"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

/**
 * Abre la ficha indicada en la URL (/?fraccionamiento=ID), por ejemplo al
 * llegar desde "Ver en mapa" en el listado. Va dentro de <Suspense> porque
 * lee los parámetros de búsqueda.
 */
export default function SeleccionDesdeUrl({ onSeleccionar }: { onSeleccionar: (id: string) => void }) {
  const id = useSearchParams().get("fraccionamiento");

  useEffect(() => {
    if (id) onSeleccionar(id.slice(0, 64));
  }, [id, onSeleccionar]);

  return null;
}
