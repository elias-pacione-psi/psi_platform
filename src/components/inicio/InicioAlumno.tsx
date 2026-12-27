import Link from 'next/link'
import { ArrowRight, ClipboardList, FileText, Headphones, ListChecks, MapPin, PlayCircle, Video, FolderHeart } from 'lucide-react'
import { MiniCalendario, type Mes } from '@/components/MiniCalendario'
import { Recorrido, type Estacion } from '@/components/Recorrido'
import { buttonVariants } from '@/components/ui/button'
import { cuandoAR, fechaConDia, hora } from '@/utils/fecha-ar'
import { cn } from '@/lib/utils'

export type Encuentro = {
  id: string
  inicio: string
  /** Clase grupal de una formación; si no, sesión individual. */
  clase: boolean
  presencial: boolean
  lugar: string | null
  enlace: string | null
}

export type Tarea = { id: string; titulo: string; detalle: string; href: string; tipo: 'entrega' | 'quiz' }

export type Material = { id: string; titulo: string; tipo: 'PDF' | 'Audio' | 'Video' | 'Material' }

export type ProgramaActual = {
  id: string
  titulo: string
  estaciones: Estacion[]
  /** Índice del primer módulo con lecciones sin completar. */
  actual: number
  terminado: boolean
  siguienteLeccionId: string | null
}

export type DatosInicioAlumno = {
  nombre: string
  soloPaciente: boolean
  ahora: string
  proximos: Encuentro[]
  /** Sala de videollamada propia del alumno, por si no hay un encuentro con enlace. */
  salaPropia: string | null
  programa: ProgramaActual | null
  cantidadProgramas: number
  tareas: Tarea[]
  materiales: Material[]
  cantidadMateriales: number
  calendario: Mes
}

const ICONO_MATERIAL = { PDF: FileText, Audio: Headphones, Video: PlayCircle, Material: FolderHeart }
const CAJA = 'rounded-2xl border border-border bg-card p-5 sm:p-[22px]'
const FILA = 'flex items-center gap-3.5 border-t border-border py-3.5 first:border-t-0 first:pt-1'
const INSIGNIA = 'grid w-14 shrink-0 place-items-center rounded-[10px] bg-muted py-3 text-tinta'
const BOTON_FILA = cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'shrink-0')

const enlaceValido = (enlace: string | null): enlace is string => Boolean(enlace && /^https?:\/\//i.test(enlace))

function BotonSala({ href, texto, principal = true }: { href: string; texto: string; principal?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant: principal ? 'default' : 'outline', size: 'lg' })}
    >
      <Video className="size-[18px]" aria-hidden />
      {texto}
    </a>
  )
}

// Inicio del alumno: arranca por lo próximo (encuentro y módulo), sigue con el avance y
// deja a mano tareas, material y el mes. Solo recibe datos: las consultas están en
// app/alumno/datos-inicio.ts.
export function InicioAlumno({
  nombre, soloPaciente, ahora, proximos, salaPropia, programa, cantidadProgramas,
  tareas, materiales, cantidadMateriales, calendario, children,
}: DatosInicioAlumno & { children?: React.ReactNode }) {
  const referencia = new Date(ahora)
  const proximo = proximos[0]
  const esClase = proximo ? proximo.clase : !soloPaciente
  const nombreEncuentro = esClase ? 'clase' : 'sesión'
  const cuando = proximo ? cuandoAR(proximo.inicio, referencia) : null
  const modulo = programa?.estaciones[programa.actual]
  const completos = programa?.estaciones.filter((e) => e.completo).length ?? 0

  // En un encuentro presencial no se ofrece la sala, salvo que tenga su propio enlace.
  const enlaceProximo = proximo ? proximo.enlace ?? (proximo.presencial ? null : salaPropia) : null
  const sala = proximo ? enlaceProximo : salaPropia

  const titulo = programa && modulo
    ? programa.terminado ? `Completaste ${programa.titulo}` : modulo.titulo
    : cuando ? `Tu próxima ${nombreEncuentro} es ${cuando}`
    // Sin programa ni agenda (cuenta recién creada) no hay nada que anunciar: se la recibe.
    : soloPaciente ? 'No tenés sesiones agendadas por ahora' : 'Te damos la bienvenida a tu espacio'

  return (
    <div className="font-sans">
      <section className="bg-hero">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-5 py-9 sm:py-11">
          <p className="text-texto">
            Hola, {nombre}.
            {programa && (
              cuando
                ? <> Tu próxima {nombreEncuentro} es <strong className="font-semibold text-tinta">{cuando}</strong>.</>
                : <> Todavía no tenés {esClase ? 'clases' : 'sesiones'} agendadas.</>
            )}
          </p>
          {programa && (
            <span className="self-start rounded-full bg-card px-3.5 py-1 text-[13px] font-medium text-tinta">
              {programa.titulo}
            </span>
          )}
          <h1 className="text-[1.875rem] font-semibold leading-tight text-tinta sm:text-[2.6rem]">{titulo}</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            {enlaceValido(sala) && <BotonSala href={sala} texto={proximo ? 'Entrar al Meet' : 'Entrar a tu sala de Meet'} principal={Boolean(proximo)} />}
            {programa?.siguienteLeccionId && (
              <Link
                href={`/alumno/programas/${programa.id}/leccion/${programa.siguienteLeccionId}`}
                className={buttonVariants({ variant: enlaceValido(sala) && proximo ? 'outline' : 'default', size: 'lg' })}
              >
                Abrir la lección
              </Link>
            )}
            {proximo?.presencial && (
              <p className="flex items-center gap-2 text-sm text-texto">
                <MapPin className="size-4" aria-hidden />
                Presencial{proximo.lugar ? ` · ${proximo.lugar}` : ''}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-8">
        {programa && programa.estaciones.length > 0 && (
          <section className={CAJA}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.6rem] font-semibold text-tinta">
                  {programa.terminado
                    ? `Completaste los ${programa.estaciones.length} módulos`
                    : `Vas por el módulo ${programa.actual + 1} de ${programa.estaciones.length}`}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {completos === 0 ? 'Recién empezás.' : `${completos} ${completos === 1 ? 'módulo completo' : 'módulos completos'}.`}
                  {!programa.terminado && completos > 0 && ' Seguís donde dejaste.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cantidadProgramas > 1 && (
                  <Link href="/alumno/programas" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                    Mis {cantidadProgramas} programas
                  </Link>
                )}
                <Link href={`/alumno/programas/${programa.id}`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                  Ver el programa
                </Link>
              </div>
            </div>
            <Recorrido estaciones={programa.estaciones} actual={programa.actual} />
          </section>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-5">
            {!soloPaciente && cantidadProgramas > 0 && (
              <section className={CAJA}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[1.375rem] font-semibold text-tinta">Tus tareas</h2>
                  <Link href="/alumno/tareas" className="text-sm font-medium text-marca underline-offset-4 hover:underline">Ver todas</Link>
                </div>
                {tareas.length === 0 ? (
                  <p className="mt-3 text-sm text-muted-foreground">No tenés tareas pendientes.</p>
                ) : (
                  <ul className="mt-2">
                    {tareas.map((t) => {
                      const Icono = t.tipo === 'quiz' ? ListChecks : ClipboardList
                      return (
                        <li key={t.id} className={FILA}>
                          <span className={INSIGNIA}><Icono className="size-5" aria-hidden /></span>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium leading-snug text-tinta">{t.titulo}</p>
                            <p className="text-[13px] text-muted-foreground">{t.detalle}</p>
                          </div>
                          <Link href={t.href} className={BOTON_FILA}>{t.tipo === 'quiz' ? 'Hacer' : 'Entregar'}</Link>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>
            )}

            <section className={CAJA}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[1.375rem] font-semibold text-tinta">Tu biblioteca</h2>
                <Link href="/alumno/materiales" className="text-sm font-medium text-marca underline-offset-4 hover:underline">
                  Ver todo{cantidadMateriales > 0 ? ` (${cantidadMateriales})` : ''}
                </Link>
              </div>
              {materiales.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">Todavía no hay material compartido con vos.</p>
              ) : (
                <ul className="mt-2">
                  {materiales.map((m) => {
                    const Icono = ICONO_MATERIAL[m.tipo]
                    return (
                      <li key={m.id} className={FILA}>
                        <span className={INSIGNIA}><Icono className="size-5" aria-hidden /></span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug text-tinta">{m.titulo}</p>
                          <p className="text-[13px] text-muted-foreground">{m.tipo}</p>
                        </div>
                        <Link href="/alumno/materiales" className={BOTON_FILA}>Abrir</Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <section className={CAJA}>
              <h2 className="text-[1.375rem] font-semibold text-tinta">Próximos encuentros</h2>
              {proximos.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">Cuando haya uno agendado, lo vas a ver acá.</p>
              ) : (
                <ul className="mt-2">
                  {proximos.slice(0, 3).map((e, i) => {
                    const [dia, numero] = fechaConDia(e.inicio).split(' ')
                    const enlace = e.enlace ?? (e.presencial ? null : salaPropia)
                    return (
                      <li key={e.id} className={FILA}>
                        <span className="w-14 shrink-0 rounded-[10px] bg-muted py-1.5 text-center text-tinta">
                          <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">{dia}</span>
                          <span className="block font-heading text-[1.3rem] font-bold leading-tight">{numero}</span>
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug text-tinta">
                            {e.clase ? 'Clase en vivo' : 'Sesión'} · {hora(e.inicio)}
                          </p>
                          <p className="text-[13px] text-muted-foreground">
                            {e.presencial ? `Presencial${e.lugar ? ` · ${e.lugar}` : ''}` : 'Virtual'}
                          </p>
                        </div>
                        {i === 0 && enlaceValido(enlace) && (
                          <a href={enlace} target="_blank" rel="noopener noreferrer" className={BOTON_FILA}>Entrar</a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>

            <section className={CAJA}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-[1.375rem] font-semibold text-tinta">
                  {new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' })
                    .format(new Date(Date.UTC(calendario.anio, calendario.mes - 1, 1)))
                    .replace(/^./, (c) => c.toUpperCase())}{' '}
                  {calendario.anio}
                </h2>
                <Link href="/alumno/agenda" className="flex items-center gap-1 text-sm font-medium text-marca underline-offset-4 hover:underline">
                  Ver agenda <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
              <MiniCalendario {...calendario} />
            </section>
          </div>
        </div>

        {children}
      </div>
    </div>
  )
}
