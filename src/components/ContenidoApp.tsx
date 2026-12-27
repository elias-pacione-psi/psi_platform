'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

// La lección y el armado de un programa ya traen su propia flecha de volver.
const SIN_FLECHA = [/^\/alumno\/programas\/[^/]+\/leccion\//, /^\/psicologo\/programas\/[^/]+$/]

// Mismo ancho que el contenido de cada página, para que la flecha quede sobre el título.
// El resto usa max-w-5xl.
const ANCHOS: [RegExp, string][] = [
  [/^\/psicologo\/(agenda|biblioteca)/, 'max-w-7xl'],
  [/^\/psicologo\/opiniones/, 'max-w-5xl'],
  [/^\/psicologo/, 'max-w-6xl'],
  [/^\/alumno\/compras/, 'max-w-3xl'],
  [/^\/alumno\/(tareas|programas\/)/, 'max-w-4xl'],
]

// Cuerpo de las áreas privadas: los inicios van a todo el ancho (abren con una banda
// teñida) y las páginas internas llevan margen y una flecha para subir un nivel.
export function ContenidoApp({ children }: { children: React.ReactNode }) {
  const ruta = usePathname()
  if (ruta === '/alumno' || ruta === '/psicologo') return <>{children}</>

  const superior = ruta.slice(0, ruta.lastIndexOf('/'))
  const conFlecha = !SIN_FLECHA.some((patron) => patron.test(ruta))
  const ancho = ANCHOS.find(([patron]) => patron.test(ruta))?.[1] ?? 'max-w-5xl'

  return (
    <div className="px-4 py-6 sm:px-6 md:px-8">
      {conFlecha && (
        <div className={cn('mx-auto mb-3', ancho)}>
          <Link
            href={superior}
            className="-ml-2 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-tinta"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Volver
          </Link>
        </div>
      )}
      {children}
    </div>
  )
}
