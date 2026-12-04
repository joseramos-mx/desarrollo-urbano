import Link from "next/link";

type Miga = { etiqueta: string; href?: string };

type Props = {
  titulo: string;
  descripcion?: string;
  migas: Miga[];
};

/** Ruta de navegación, título con línea de acento y descripción breve. */
export default function EncabezadoPagina({ titulo, descripcion, migas }: Props) {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 pt-5 pb-5 sm:px-8 sm:pt-6">
      <nav aria-label="Ruta" className="mb-2 text-xs text-tinta-4">
        <ol className="flex flex-wrap gap-1.5">
          {migas.map((m, i) => (
            <li key={m.etiqueta} className="flex gap-1.5">
              {i > 0 && <span aria-hidden="true">›</span>}
              {m.href ? (
                <Link href={m.href} className="underline-offset-2 hover:underline">
                  {m.etiqueta}
                </Link>
              ) : (
                <span aria-current={i === migas.length - 1 ? "page" : undefined}>{m.etiqueta}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="font-serif text-[26px] leading-tight font-semibold sm:text-[32px]">{titulo}</h1>
      <div className="mt-2.5 mb-2 h-[3px] w-14 bg-azul-300" aria-hidden="true" />
      {descripcion && <p className="max-w-[640px] text-sm text-tinta-3">{descripcion}</p>}
    </div>
  );
}
