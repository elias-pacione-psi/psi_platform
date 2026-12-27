'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronDown, Eye, LayoutDashboard, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { BrandLogo } from '@/components/BrandLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button, buttonVariants } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'
import { cn } from '@/lib/utils'

type Item = { titulo: string; href: string }
type Grupo = { titulo: string; items: Item[] }
type Entrada = Item | Grupo

const MENU_ALUMNO: Item[] = [
  { titulo: 'Inicio', href: '/alumno' },
  { titulo: 'Mis programas', href: '/alumno/programas' },
  // Mismo nombre que "Biblioteca" del panel: es la misma sección vista desde el otro lado.
  { titulo: 'Biblioteca', href: '/alumno/materiales' },
  { titulo: 'Tareas', href: '/alumno/tareas' },
  { titulo: 'Mi agenda', href: '/alumno/agenda' },
  // Solo tiene contenido para quien creó la cuenta después de comprar un ebook.
  { titulo: 'Mis compras', href: '/alumno/compras' },
]

// Lo que ve quien es solo paciente: cuenta, material y agenda. Programas, Tareas y Mis
// compras serían tres listas vacías.
const MENU_PACIENTE: Item[] = [
  { titulo: 'Inicio', href: '/alumno' },
  { titulo: 'Biblioteca', href: '/alumno/materiales' },
  { titulo: 'Mi agenda', href: '/alumno/agenda' },
]

const MENU_PSICOLOGO: Entrada[] = [
  { titulo: 'Inicio', href: '/psicologo' },
  {
    titulo: 'Personas',
    items: [
      { titulo: 'Alumnos', href: '/psicologo/alumnos' },
      { titulo: 'Pacientes', href: '/psicologo/pacientes' },
      { titulo: 'Opiniones', href: '/psicologo/opiniones' },
    ],
  },
  {
    titulo: 'Contenido',
    items: [
      { titulo: 'Programas', href: '/psicologo/programas' },
      { titulo: 'Formaciones', href: '/psicologo/cohortes' },
      { titulo: 'Biblioteca', href: '/psicologo/biblioteca' },
      { titulo: 'Podcast', href: '/psicologo/podcast' },
      { titulo: 'Disco Duro', href: '/psicologo/archivos' },
    ],
  },
  { titulo: 'ebooks', href: '/psicologo/ebooks' },
  { titulo: 'Entregas', href: '/psicologo/entregas' },
  { titulo: 'Agenda', href: '/psicologo/agenda' },
]

const esGrupo = (entrada: Entrada): entrada is Grupo => 'items' in entrada

// Los inicios se marcan solo en su propia URL; el resto, también en sus subpáginas.
const estaActivo = (ruta: string, href: string) =>
  ruta === href || (href !== '/alumno' && href !== '/psicologo' && ruta.startsWith(`${href}/`))

const PASTILLA = 'inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm'

type Props = { esPsicologo?: boolean; soloPaciente?: boolean }

// Menú superior de las dos áreas privadas (reemplaza a la barra lateral).
export function Encabezado({ esPsicologo = false, soloPaciente = false }: Props) {
  const ruta = usePathname()
  const router = useRouter()
  const [saliendo, setSaliendo] = useState(false)
  const [elegido, setElegido] = useState<{ ruta: string; grupo: string | null } | null>(null)
  const barra = useRef<HTMLElement>(null)

  // En teléfono el menú scrollea en horizontal: la sección abierta tiene que quedar a la vista.
  useEffect(() => {
    const nav = barra.current
    const activo = nav?.querySelector<HTMLElement>('[aria-current="page"]')
    if (nav && activo) nav.scrollLeft = activo.offsetLeft - (nav.clientWidth - activo.offsetWidth) / 2
  }, [ruta])

  const enPanel = ruta.startsWith('/psicologo')
  const menu: Entrada[] = enPanel ? MENU_PSICOLOGO : soloPaciente ? MENU_PACIENTE : MENU_ALUMNO
  const grupoActual = menu.find((e) => esGrupo(e) && e.items.some((i) => estaActivo(ruta, i.href)))?.titulo ?? null
  // Al cambiar de página vuelve a mandar la sección en la que se está parado.
  const abierto = elegido?.ruta === ruta ? elegido.grupo : grupoActual

  async function cerrarSesion() {
    setSaliendo(true)
    const { error } = await createClient().auth.signOut()
    if (error) {
      console.error('No se pudo cerrar la sesión:', error.message)
      toast.error('No se pudo cerrar la sesión. Probá de nuevo.')
      setSaliendo(false)
      return
    }
    router.push('/')
    router.refresh()
  }

  const cambio = enPanel
    ? { href: '/alumno', texto: 'Ver como alumno', Icono: Eye }
    : { href: '/psicologo', texto: 'Volver al panel', Icono: LayoutDashboard }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-crema">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-1.5 px-4 py-2.5 sm:px-5">
        <BrandLogo href={enPanel ? '/psicologo' : '/alumno'} />

        <div className="relative order-last w-full min-w-0 min-[1100px]:order-none min-[1100px]:w-auto min-[1100px]:flex-1">
          <nav
            ref={barra}
            aria-label="Principal"
            className="relative flex items-center gap-0.5 overflow-x-auto py-0.5 pr-8 [scrollbar-width:none] min-[1100px]:justify-end min-[1100px]:pr-0 [&::-webkit-scrollbar]:hidden"
          >
            {menu.map((entrada) => {
              if (!esGrupo(entrada)) {
                const activo = estaActivo(ruta, entrada.href)
                return (
                  <Link
                    key={entrada.titulo}
                    href={entrada.href}
                    aria-current={activo ? 'page' : undefined}
                    className={cn(PASTILLA, activo ? 'bg-tinta font-medium text-crema' : 'text-texto hover:bg-muted hover:text-tinta')}
                  >
                    {entrada.titulo}
                  </Link>
                )
              }
              const desplegado = abierto === entrada.titulo
              return (
                <button
                  key={entrada.titulo}
                  type="button"
                  data-grupo={entrada.titulo}
                  aria-expanded={desplegado}
                  aria-controls={`submenu-${entrada.titulo}`}
                  onClick={() => setElegido({ ruta, grupo: desplegado ? null : entrada.titulo })}
                  className={cn(
                    PASTILLA,
                    'cursor-pointer',
                    grupoActual === entrada.titulo || desplegado
                      ? 'bg-muted font-medium text-tinta'
                      : 'text-texto hover:bg-muted hover:text-tinta',
                  )}
                >
                  {entrada.titulo}
                  <ChevronDown className={cn('size-4', desplegado && 'rotate-180')} aria-hidden />
                </button>
              )
            })}
          </nav>
          {/* Señal de que el menú sigue hacia la derecha cuando no entra. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-crema to-transparent min-[1100px]:hidden"
          />
        </div>

        <div className="ml-auto flex items-center gap-1 min-[1100px]:ml-0">
          {esPsicologo && (
            <Link href={cambio.href} className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:size-10 max-sm:px-0')}>
              <cambio.Icono className="size-4 sm:hidden" aria-hidden />
              <span className="max-sm:sr-only">{cambio.texto}</span>
            </Link>
          )}
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={cerrarSesion} disabled={saliendo} aria-label="Cerrar sesión" title="Cerrar sesión">
            <LogOut className="size-5" aria-hidden />
          </Button>
        </div>
      </div>

      {menu.filter(esGrupo).map((grupo) => (
        <nav
          key={grupo.titulo}
          id={`submenu-${grupo.titulo}`}
          aria-label={grupo.titulo}
          hidden={abierto !== grupo.titulo}
          className="border-t border-border bg-muted"
        >
          <div className="mx-auto flex max-w-[1200px] flex-wrap gap-1 px-4 py-1.5 sm:px-5 min-[1100px]:justify-end">
            {grupo.items.map((item) => {
              const activo = estaActivo(ruta, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={activo ? 'page' : undefined}
                  className={cn(PASTILLA, activo ? 'bg-card font-medium text-tinta' : 'text-texto hover:bg-card hover:text-tinta')}
                >
                  {item.titulo}
                </Link>
              )
            })}
          </div>
        </nav>
      ))}
    </header>
  )
}
