import type { Metadata, Viewport } from "next";
import { Noto_Sans, Source_Serif_4 } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SCRIPT_TEMA } from "@/lib/tema/script";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Desarrollo Urbano · Registro público de fraccionamientos",
    template: "%s · Desarrollo Urbano",
  },
  description:
    "Consulta la ubicación y el estado de los fraccionamientos registrados en el municipio.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121a26" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${notoSans.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <head>
        {/* Aplica el tema antes de pintar para evitar parpadeo */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-superficie focus:px-4 focus:py-2 focus:text-acento focus:shadow"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
