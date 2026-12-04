const formatoFecha = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2024-03-12" → "12 mar 2024" */
export function formatearFecha(iso: string) {
  return formatoFecha.format(new Date(`${iso}T00:00:00Z`)).replace(".", "");
}

export const formatearNumero = (n: number) => n.toLocaleString("es-MX");

const formatoFechaHora = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

/** "2026-11-28T10:42" → "28 nov 2026, 10:42" (se muestra tal cual, sin convertir zona horaria) */
export function formatearFechaHora(iso: string) {
  return formatoFechaHora.format(new Date(`${iso}:00Z`)).replace(/\./g, "");
}
