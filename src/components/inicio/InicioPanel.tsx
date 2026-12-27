import Link from 'next/link'
import { ArrowRight, CheckCircle2, Inbox, UserPlus, Video } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type EncuentroDelDia = {
  id: string
  hora: string
  quien: string
  detalle: string
  enlace: string | null
  ficha: { href: string; texto: string }
}

export type DatosInicioPanel = {
  /** "Jueves 14 de enero". */
  fecha: string
  encuentros: EncuentroDelDia[]
  /** El primero que viene después de hoy, para cuando el día está libre. */
  proximo: { cuando: string; quien: string } | null
  entregas: number
  solicitudes: number
}

const ATAJOS = [
  { texto: 'Agendar encuentro', href: '/psicologo/agenda' },
  { texto: 'Invitar alumno', href: '/psicologo/alumnos' },
  { texto: 'Subir material', href: '/psicologo/biblioteca' },
  { texto: 'Cargar episodio', href: '/psicologo/podcast' },
]

const CAJA = 'rounded-2xl border border-border bg-card p-5 sm:p-[22px]'
const BOTON = buttonVariants({ variant: 'outline', size: 'sm' })

// Inicio del psicólogo: la agenda del día y lo que espera respuesta. Todo es agenda o
// administración — nada de contenido clínico, igual que el resto de la app.
export function InicioPanel({ fecha, encuentros, proximo, entregas, solicitudes }: DatosInicioPanel) {
  const cantidad = encuentros.length
  const pendientes = [
    { cuantos: entregas, icono: Inbox, titulo: entregas === 1 ? '1 entrega' : `${entregas} entregas`, texto: entregas === 1 ? 'Espera devolución' : 'Esperan devolución', href: '/psicologo/entregas' },
    { cuantos: solicitudes, icono: UserPlus, titulo: solicitudes === 1 ? '1 solicitud' : `${solicitudes} solicitudes`, texto: 'Sin responder', href: '/psicologo/alumnos' },
  ].filter((p) => p.cuantos > 0)

  return (
    <div className="font-sans">
      <section className="bg-hero">
        <div className="mx-auto max-w-[1120px] px-5 py-9">
          <h1 className="text-[1.875rem] font-semibold leading-tight text-tinta sm:text-[2.6rem]">
            {cantidad === 0 ? 'Hoy no tenés encuentros' : `Hoy tenés ${cantidad} ${cantidad === 1 ? 'encuentro' : 'encuentros'}`}
          </h1>
          <p className="mt-2 text-texto">
            {fecha}.{' '}
            {entregas > 0 ? (
              <>
                Hay <strong className="font-semibold text-tinta">{entregas === 1 ? '1 entrega' : `${entregas} entregas`}</strong> esperando devolución.
              </>
            ) : (
              'No hay entregas esperando devolución.'
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1120px] items-start gap-6 px-5 py-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col gap-3.5">
          <h2 className="text-2xl font-semibold text-tinta">Hoy</h2>
          {cantidad === 0 ? (
            <div className={CAJA}>
              <p className="text-texto">
                {proximo ? <>El próximo es <strong className="font-semibold text-tinta">{proximo.cuando}</strong> con {proximo.quien}.</> : 'No hay encuentros agendados por ahora.'}
              </p>
              <Link href="/psicologo/agenda" className={cn(BOTON, 'mt-3')}>Ver la agenda</Link>
            </div>
          ) : (
            encuentros.map((e) => (
              <article key={e.id} className={cn(CAJA, 'flex flex-wrap items-center justify-between gap-4')}>
                <div className="flex min-w-0 items-center gap-4">
                  <span className="w-[74px] shrink-0 rounded-[10px] bg-muted py-3 text-center font-heading text-[1.2rem] font-bold text-tinta">
                    {e.hora}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-tinta">{e.quien}</p>
                    <p className="text-sm text-muted-foreground">{e.detalle}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {e.enlace && /^https?:\/\//i.test(e.enlace) && (
                    <a href={e.enlace} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: 'sm' })}>
                      <Video className="size-4" aria-hidden />
                      Entrar al Meet
                    </a>
                  )}
                  <Link href={e.ficha.href} className={BOTON}>{e.ficha.texto}</Link>
                </div>
              </article>
            ))
          )}
        </section>

        <div className="flex min-w-0 flex-col gap-5">
          <section className={CAJA}>
            <h2 className="text-[1.375rem] font-semibold text-tinta">Para revisar</h2>
            {pendientes.length === 0 ? (
              <p className="mt-3 flex items-center gap-2.5 text-sm text-texto">
                <CheckCircle2 className="size-5 shrink-0 text-marca" aria-hidden />
                Todo al día: no hay entregas ni solicitudes pendientes.
              </p>
            ) : (
              <ul className="mt-2">
                {pendientes.map(({ icono: Icono, titulo, texto, href }) => (
                  <li key={href} className="border-t border-border first:border-t-0">
                    <Link href={href} className="group flex items-center gap-3.5 py-3.5">
                      <span className="grid w-14 shrink-0 place-items-center rounded-[10px] bg-muted py-3 text-tinta">
                        <Icono className="size-5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-tinta">{titulo}</span>
                        <span className="block text-[13px] text-muted-foreground">{texto}</span>
                      </span>
                      <ArrowRight className="size-5 text-muted-foreground group-hover:text-marca" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={CAJA}>
            <h2 className="text-[1.375rem] font-semibold text-tinta">Atajos</h2>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {ATAJOS.map((a) => (
                <Link key={a.href} href={a.href} className={BOTON}>{a.texto}</Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
