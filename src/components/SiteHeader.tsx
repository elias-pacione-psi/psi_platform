'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandLogo } from '@/components/BrandLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Mismo header en todas las páginas públicas (landing, ebooks, cursos, formaciones,
// supervisiones, terapia individual). Antes cada una tenía su propia versión
// achicada (ebooks sin lema ni nav; las de servicio solo con un link de texto) y se
// desincronizaban. Con un solo componente compartido hay un único lugar que mantener.
//
// Es client component sólo por usePathname(): sin saber en qué ruta estamos no se puede
// marcar la sección activa, que era el punto 5 del feedback ("recalcar con algún color
// el tema en el que estás, o poner un óvalo blanco para que quede seleccionado").
// Reunión con el psicólogo (minuta del 2026-09-15): el problema de fondo era que
// "los profesionales no entienden qué es para quién". Formaciones sale de la barra y
// pasa a vivir dentro de Supervisiones, que queda como la puerta de entrada de todo lo
// dirigido a profesionales (supervisión + formaciones + cursos dedicados). Cursos queda
// como la oferta para público general. Quién soy abre la barra: es la presentación de
// la persona detrás de todo lo demás (bio, enfoques y fotos de charlas y seminarios).
// La página /formaciones sigue existiendo y se llega desde Supervisiones — por eso
// `rutasRelacionadas`, para que estando ahí la barra igual marque Supervisiones y no
// deje a la persona sin saber dónde está parada.
const SECCIONES_NAV: { titulo: string; href: string; rutasRelacionadas?: string[] }[] = [
  { titulo: 'Quién soy', href: '/quien-soy' },
  // Material gratuito y abierto: va pegado a Quién soy porque es la otra puerta de
  // entrada sin compromiso, antes de cualquier cosa que se compra o se asigna.
  { titulo: 'Podcast', href: '/podcast' },
  { titulo: 'ebooks', href: '/ebooks' },
  { titulo: 'Cursos', href: '/cursos' },
  { titulo: 'Supervisiones', href: '/supervisiones', rutasRelacionadas: ['/formaciones'] },
  { titulo: 'Terapia individual', href: '/terapia-individual' },
  { titulo: 'Psicología y Fe', href: '/psicologia-y-fe' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-crema/90 px-4 py-2.5 font-sans backdrop-blur-sm sm:px-5">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-1.5">
        <BrandLogo href="/" />

        <div className="relative order-last w-full min-[1200px]:order-none min-[1200px]:w-auto min-[1200px]:flex-1">
          <nav
            aria-label="Principal"
            className="flex items-center gap-0.5 overflow-x-auto py-0.5 [scrollbar-width:none] min-[1200px]:justify-end min-[1200px]:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {SECCIONES_NAV.map((seccion) => {
              const activo = [seccion.href, ...(seccion.rutasRelacionadas ?? [])].some(
                (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`),
              )
              return (
                <Link
                  key={seccion.titulo}
                  href={seccion.href}
                  aria-current={activo ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-[11px] text-sm',
                    activo ? 'bg-tinta font-medium text-crema' : 'text-texto hover:bg-muted hover:text-tinta',
                  )}
                >
                  {seccion.titulo}
                </Link>
              )
            })}
          </nav>
          {/* En teléfono la nav scrollea en horizontal y las dos últimas secciones quedan
              fuera de pantalla sin ninguna señal de que existen. El desvanecido sobre el
              borde derecho es esa señal. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-crema to-transparent min-[1200px]:hidden"
          />
        </div>

        <div className="ml-auto flex items-center gap-1.5 min-[1200px]:ml-0">
          <ThemeToggle />
          <Link href="/login" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-4 sm:px-6')}>
            Ingresar
          </Link>
        </div>
      </div>
    </header>
  )
}
