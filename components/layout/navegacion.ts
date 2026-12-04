export type EnlaceNav = { href: string; etiqueta: string };

export const ENLACES_PRINCIPALES: EnlaceNav[] = [
  { href: "/", etiqueta: "Mapa" },
  { href: "/listado", etiqueta: "Listado" },
  { href: "/acerca", etiqueta: "Acerca del registro" },
];

export const ENLACES_LEGALES: EnlaceNav[] = [
  { href: "/aviso-de-privacidad", etiqueta: "Aviso de privacidad" },
  { href: "/terminos", etiqueta: "Términos de uso" },
  { href: "/accesibilidad", etiqueta: "Accesibilidad" },
];
