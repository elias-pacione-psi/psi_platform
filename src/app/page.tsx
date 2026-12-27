import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, FolderHeart, ShieldCheck, BookOpen, MessagesSquare, Sofa } from 'lucide-react'
import { SiteHeader } from '@/components/SiteHeader'
import { PieSitio } from '@/components/PieSitio'
import { DibujoConsultorio } from '@/components/DibujoConsultorio'
import { IlustracionSitio } from '@/components/IlustracionSitio'
import { ConceptoGlifo, type ConceptoGlifoNombre } from '@/components/ConceptoGlifo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CITA, COLEGIATURA, DATOS_RAPIDOS, FOTOS_PERFIL, PRESENTACION } from '@/utils/perfil-profesional'
import { DATOS_TITULAR } from '@/utils/datos-titular'
import type { SlugIlustracion } from '@/utils/ilustraciones'
import { LandingClient } from './LandingClient'

// Las ilustraciones salen del bucket: se regenera una vez por hora, igual que las
// páginas de cada servicio.
export const revalidate = 3600

// Los tres servicios que se explican con dibujo, en el orden en que se muestran.
const SERVICIOS: {
  titulo: string
  texto: string
  chips: string[]
  href: string
  ilustracion: SlugIlustracion
  icono: typeof Sofa
}[] = [
  {
    titulo: 'Terapia individual',
    texto: 'Acompañamiento psicológico individual, presencial o virtual, en un espacio confidencial pensado a tu ritmo.',
    chips: ['Presencial', 'Virtual', 'Confidencial'],
    href: '/terapia-individual',
    ilustracion: 'terapia-encuentro',
    icono: Sofa,
  },
  {
    titulo: 'Cursos',
    texto: 'Contenido grabado y organizado en módulos y lecciones, para ir avanzando cuando tengas tiempo, sin horarios fijos que cumplir.',
    chips: ['Público general', 'Grabados', 'Por módulos'],
    href: '/cursos',
    ilustracion: 'cursos-leccion-grabada',
    icono: BookOpen,
  },
  {
    titulo: 'Supervisiones y formaciones',
    texto: 'Un lugar para revisar casos, dudas técnicas y tu propio proceso profesional, acompañado por alguien con más recorrido.',
    chips: ['Para psicólogos', 'Estudiantes avanzados'],
    href: '/supervisiones',
    ilustracion: 'supervisiones-colegas',
    icono: MessagesSquare,
  },
]

const OTRAS = [
  { titulo: 'ebooks', texto: 'Material para leer a tu ritmo. Comprás y lo tenés al instante.', href: '/ebooks' },
  { titulo: 'Podcast', texto: 'Episodios gratuitos de Psicología con sentido.', href: '/podcast' },
  { titulo: 'Psicología y Fe', texto: 'Un puente profesional y humano entre la salud mental y la vida espiritual.', href: '/psicologia-y-fe' },
]

// Los cuatro conceptos que el brief define como la esencia de la marca, cada uno con su
// dibujo (ver ConceptoGlifo.tsx).
const CONCEPTOS: { titulo: string; texto: string; glifo: ConceptoGlifoNombre }[] = [
  { titulo: 'Pausa', glifo: 'pausa', texto: 'Un momento para detenerse, bajar el ritmo y conectar con uno mismo.' },
  { titulo: 'Escucha', glifo: 'escucha', texto: 'La conversación como herramienta de encuentro y comprensión.' },
  { titulo: 'Contención', glifo: 'contencion', texto: 'Un espacio seguro donde lo que te pasa puede ser acompañado.' },
  { titulo: 'Cercanía', glifo: 'cercania', texto: 'Una identidad cálida y humana que prioriza el vínculo y la confianza.' },
]

const PLATAFORMA = [
  { icono: FolderHeart, titulo: 'Material a tu medida', texto: 'Solo ves el contenido que Elias preparó para vos, organizado en programas y una biblioteca de apoyo.' },
  { icono: Calendar, titulo: 'Tus encuentros', texto: 'La agenda de tus próximos encuentros, presenciales o virtuales, con acceso directo a la videollamada.' },
  // "Acceso únicamente por invitación" quedó desactualizado: los ebooks se compran
  // directo, sin invitación. Lo que sigue siendo cierto —y lo que importa acá— es que
  // nada de lo que un alumno hace en la plataforma se publica ni se comparte.
  { icono: ShieldCheck, titulo: 'Privado', texto: 'Tu actividad en la plataforma no se publica ni se comparte con nadie.' },
]

const FOTO_SOBRE = FOTOS_PERFIL.find((f) => f.src.endsWith('seminario-campera.jpg')) ?? FOTOS_PERFIL[0]

const ENLACE_MAS = 'inline-flex min-h-11 items-center gap-2 self-start font-medium text-marca underline-offset-4 hover:underline'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-crema font-sans">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-hero">
          <DibujoConsultorio />
          <div className="relative mx-auto flex max-w-[880px] flex-col items-center gap-6 px-5 py-20 text-center sm:py-28">
            <h1 className="text-[2.25rem] font-semibold leading-[1.1] text-tinta sm:text-5xl lg:text-[4rem]">
              No estás solo en tu proceso
            </h1>
            <p className="max-w-[34em] text-balance text-[1.0625rem] leading-relaxed text-texto sm:text-[1.1875rem]">
              Un espacio profesional, humano y seguro donde tu mente, tus emociones y tu
              espiritualidad pueden ser escuchadas y comprendidas.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="#contacto" className={cn(buttonVariants({ size: 'lg' }), 'h-12 px-7')}>
                Comenzar proceso
              </Link>
              <Link href="#sobre" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 px-7')}>
                Conocé a Elías
              </Link>
            </div>
          </div>
        </section>

        <section id="servicios" className="mx-auto w-full max-w-[1120px] px-5 py-16 sm:py-20">
          <h2 className="mb-8 text-[1.75rem] font-semibold text-tinta sm:text-4xl">Cómo puedo acompañarte</h2>

          {SERVICIOS.map((s, i) => (
            <article key={s.href} className="grid items-center gap-x-[52px] gap-y-6 border-t border-border py-9 md:grid-cols-2">
              <IlustracionSitio
                slug={s.ilustracion}
                icon={s.icono}
                etiqueta={s.titulo}
                sinPie
                className={i % 2 === 1 ? 'md:order-2' : undefined}
              />
              <div className="flex flex-col gap-3.5">
                <h3 className="text-[1.75rem] font-semibold leading-tight text-tinta">{s.titulo}</h3>
                <p className="leading-relaxed text-texto">{s.texto}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.chips.map((chip) => (
                    <li key={chip} className="rounded-full bg-muted px-3.5 py-1 text-[13px] font-medium text-tinta">
                      {chip}
                    </li>
                  ))}
                </ul>
                <Link href={s.href} className={ENLACE_MAS}>
                  Conocer más <span className="sr-only">sobre {s.titulo}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}

          <div className="grid gap-x-11 border-t border-border sm:grid-cols-3">
            {OTRAS.map((o) => (
              <Link key={o.href} href={o.href} className="group flex flex-col gap-2 py-7">
                <h3 className="text-[1.3rem] font-semibold text-tinta underline-offset-[5px] group-hover:underline">
                  {o.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-texto">{o.texto}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* SOBRE ELÍAS — introducción breve. El detalle (trayectoria, enfoques, áreas de
            trabajo, fotos) vive en /quien-soy; los datos compartidos, en
            utils/perfil-profesional.ts. El nombre y la matrícula acompañan toda
            publicidad profesional. */}
        <section id="sobre" className="mx-auto w-full max-w-[1120px] px-5 pb-20 pt-2">
          <div className="grid items-center gap-[52px] md:grid-cols-[minmax(0,430px)_minmax(0,1fr)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FOTO_SOBRE.src}
              alt={FOTO_SOBRE.alt}
              width={720}
              height={900}
              loading="lazy"
              className="mx-auto aspect-[4/5] w-full max-w-[430px] rounded-2xl object-cover"
            />
            <div className="flex flex-col gap-[18px]">
              <h2 className="text-[1.75rem] font-semibold text-tinta sm:text-4xl">Sobre Elías</h2>
              <p className="leading-relaxed text-texto">{PRESENTACION}</p>
              <blockquote className="font-serif text-[1.375rem] font-medium italic leading-normal text-tinta">
                &ldquo;{CITA}&rdquo;
              </blockquote>
              <dl className="flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-[18px]">
                {DATOS_RAPIDOS.map(({ icono: Icono, titulo, texto }) => (
                  <div key={titulo} className="flex items-center gap-2.5">
                    <Icono className="size-5 shrink-0 text-tinta" aria-hidden />
                    <div>
                      <dt className="text-xs leading-tight text-muted-foreground">{titulo}</dt>
                      <dd className="text-sm font-medium text-tinta">{texto}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-muted-foreground">
                {COLEGIATURA} · {DATOS_TITULAR.matricula}
              </p>
              <Link href="/quien-soy" className={ENLACE_MAS}>
                Conocé más sobre Elías <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* CONCEPTOS — pausa, escucha, contención, cercanía */}
        <section className="bg-hero">
          <div className="mx-auto grid max-w-[1120px] gap-9 px-5 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-4">
            {CONCEPTOS.map(({ titulo, texto, glifo }) => (
              <div key={titulo} className="flex flex-col gap-3.5">
                <ConceptoGlifo nombre={glifo} className="h-[82px] w-auto self-start text-tinta" />
                <h3 className="text-[1.3rem] font-semibold text-tinta">{titulo}</h3>
                <p className="text-sm leading-relaxed text-texto">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1120px] px-5 py-16 sm:py-20">
          <h2 className="mb-8 text-[1.75rem] font-semibold text-tinta sm:text-4xl">Adentro de la plataforma</h2>
          <div className="grid gap-x-11 gap-y-7 md:grid-cols-3">
            {PLATAFORMA.map(({ icono: Icono, titulo, texto }) => (
              <div key={titulo} className="flex flex-col gap-2 border-t border-border pt-5">
                <Icono className="size-[26px] text-marca" strokeWidth={1.6} aria-hidden />
                <h3 className="text-[1.3rem] font-semibold text-tinta">{titulo}</h3>
                <p className="text-sm leading-relaxed text-texto">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Suspense: LandingClient usa useSearchParams() (para preseleccionar el interés
            que trajo el botón de la nav), y Next exige envolver eso en un límite de
            Suspense para poder generar la página como estática. */}
        <Suspense>
          <LandingClient />
        </Suspense>
      </main>

      <PieSitio />
    </div>
  )
}
