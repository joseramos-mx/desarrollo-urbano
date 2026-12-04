"use client";

import { useSyncExternalStore } from "react";

export type Tema = "claro" | "oscuro";

const CLAVE = "tema";
const EVENTO = "cambio-tema";

function aplicar(tema: Tema) {
  const raiz = document.documentElement;
  raiz.classList.toggle("dark", tema === "oscuro");
  raiz.style.colorScheme = tema === "oscuro" ? "dark" : "light";
  window.dispatchEvent(new Event(EVENTO));
}

function guardado(): string | null {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

function suscribir(avisar: () => void) {
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");
  // Si el usuario no ha elegido, seguir el tema del sistema
  const onSistema = () => {
    if (!guardado()) aplicar(sistema.matches ? "oscuro" : "claro");
  };
  // Sincronizar entre pestañas
  const onStorage = (e: StorageEvent) => {
    if (e.key === CLAVE && (e.newValue === "claro" || e.newValue === "oscuro")) aplicar(e.newValue);
  };
  sistema.addEventListener("change", onSistema);
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENTO, avisar);
  return () => {
    sistema.removeEventListener("change", onSistema);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENTO, avisar);
  };
}

const leer = (): Tema => (document.documentElement.classList.contains("dark") ? "oscuro" : "claro");

/** Tema actual (null en el servidor) y función para cambiarlo. */
export function useTema() {
  const tema = useSyncExternalStore<Tema | null>(suscribir, leer, () => null);

  const cambiar = (nuevo: Tema) => {
    try {
      localStorage.setItem(CLAVE, nuevo);
    } catch {
      /* almacenamiento no disponible: el cambio dura solo esta visita */
    }
    aplicar(nuevo);
  };

  return { tema, cambiar };
}
