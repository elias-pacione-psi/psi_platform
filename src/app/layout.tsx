import type { Metadata } from "next";
import { Poppins, Lora } from "next/font/google";
import "./globals.css";

// Tipografías del brief (Concepto 1): Poppins para el cuerpo y la interfaz, Lora
// para los títulos, las citas y el claim de marca.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  // La itálica real se usa en citas y saludos; sin cargarla el navegador la simula.
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Elias Pacione | Psicología con sentido",
  description: "Plataforma privada de formación y acompañamiento psicológico de Elias Pacione",
};

import type { Viewport } from 'next';

// Sin `maximumScale`/`userScalable: false` a propósito: fijarlos en 1 apagaba el
// pinch-to-zoom nativo en TODA la app, que es justo el gesto con el que se leen los
// documentos en el teléfono (PDFs, imágenes de lecciones, tablas). Además incumple
// WCAG 1.4.4. En escritorio no cambia nada — ahí el zoom siempre fue el del navegador.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes escribe la clase del tema en <html>
    // con un script inline, antes del primer pintado. El HTML del servidor y el
    // del cliente difieren a propósito en este elemento.
    <html
      lang="es"
      suppressHydrationWarning
      className={`${poppins.variable} ${lora.variable} h-full antialiased scroll-smooth scroll-pt-28`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
