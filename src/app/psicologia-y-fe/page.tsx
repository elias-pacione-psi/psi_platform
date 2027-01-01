import Link from 'next/link'
import { BookOpen, Users, MessageSquareQuote, ShieldCheck, ArrowRight, HeartHandshake, Sparkles, UserCheck, TreeDeciduous } from 'lucide-react'
import { IlustracionSitio } from '@/components/IlustracionSitio'
import { VideoHero } from '@/components/VideoHero'
import { SiteHeader } from '@/components/SiteHeader'
import { PieSitio } from '@/components/PieSitio'

export const metadata = { title: 'Psicología y Fe | Elias Pacione' }

// Ver formaciones/page.tsx: se regenera cada hora para que un reemplazo de las ilustraciones en el bucket se note solo.
export const revalidate = 3600

const SERVICIOS = [
  {
    icono: Users,
    titulo: 'Charlas presenciales',
    subtitulo: 'Salud mental y fe en comunidad',
    texto: 'Talleres, jornadas y encuentros grupales o presenciales enfocados en la educación emocional, la prevención y el abordaje de la salud mental desde una perspectiva integral.',
  },
  {
    icono: MessageSquareQuote,
    titulo: 'Consultas pastorales',
    subtitulo: 'Orientación para líderes e iglesias',
    texto: 'Espacio de asesoramiento y contención técnica para pastores y referentes de comunidad en el acompañamiento de casos complejos y cuidado del propio equipo.',
  },
  {
    icono: UserCheck,
    titulo: 'Supervisión a psicólogos cristianos',
    subtitulo: 'Acompañamiento entre profesionales',
    texto: 'Supervisión clínica y ética orientada a profesionales de la psicología que acompañan a consultantes con una cosmovisión de fe o en comunidades cristianas.',
  },
]

export default function PsicologiaYFePage() {
  return (
    <main className="min-h-screen bg-crema font-sans flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="border-b border-border bg-hero">
        <div className="max-w-5xl mx-auto px-6 pt-16 pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-marca mb-4">
              Psicología y Fe
            </p>
            <h1 className="text-tinta text-4xl md:text-5xl font-heading font-semibold mb-5 leading-[1.15] tracking-tight">
              Psicología aplicada para la comunidad cristiana
            </h1>
            <p className="font-serif text-tinta/75 text-lg leading-relaxed mb-8">
              Un puente profesional y humano entre la salud mental y la vida espiritual,
              brindando herramientas clínicas fundamentadas para personas, líderes y profesionales.
            </p>
            <Link
              href="/?interes=psicologia_fe#contacto"
              className="inline-flex items-center gap-2 bg-marca text-crema px-8 py-3.5 rounded-full font-medium text-base transition-colors hover:bg-marca-hondo"
            >
              Quiero más información <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <VideoHero
            archivo="Psicologia y fe.mp4"
            poster="/hero-psicologia-y-fe-poster.jpg"
            etiqueta="Psicología y fe integrada"
            fallback={
              <IlustracionSitio
                slug="fe-puente"
                icon={HeartHandshake}
                etiqueta="Psicología y fe integrada"
                variante="marca"
                prioridad
              />
            }
          />
        </div>
      </section>

      {/* QUÉ ES — ilustración a la izquierda; en mobile el texto va primero (ver /cursos). */}
      <section className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="md:order-2">
            <h2 className="text-tinta text-2xl md:text-3xl font-heading font-semibold mb-5 tracking-tight">
              ¿En qué consiste este espacio?
            </h2>
            <p className="font-serif text-tinta/75 text-base leading-relaxed">
              Entendemos que la mente, las emociones y la espiritualidad forman parte de una misma
              unidad integral. Este espacio ofrece intervenciones psicológicas rigurosas, éticas y
              respetuosas de los valores de fe, sin confundir el rol del profesional de la salud mental
              con el del acompañamiento pastoral, sino integrándolos armónicamente.
            </p>
          </div>
          <IlustracionSitio
            slug="fe-integral"
            icon={TreeDeciduous}
            etiqueta="Mente, emociones y espiritualidad"
            variante="sage"
            className="md:order-1"
          />
        </div>
      </section>

      {/* TRES PILARES / SERVICIOS */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="mb-10">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-marca mb-2">
              Modalidades de trabajo
            </p>
            <h2 className="text-tinta text-2xl md:text-3xl font-heading font-semibold tracking-tight">
              ¿Cómo nos organizamos?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICIOS.map(({ icono: Icono, titulo, subtitulo, texto }, i) => (
              <div key={titulo} className="bg-card rounded-2xl border border-border p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Icono className="w-7 h-7 text-marca" strokeWidth={1.5} />
                    <span className="font-heading font-semibold text-marca text-sm">{`0${i + 1}`}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-tinta text-lg mb-1 tracking-tight">{titulo}</h3>
                  <p className="text-xs font-medium text-marca mb-3">{subtitulo}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIDENCIALIDAD Y RIGOR */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <IlustracionSitio
            slug="fe-enfoque-profesional"
            icon={BookOpen}
            etiqueta="Enfoque profesional"
            variante="marca"
            className="md:order-2"
          />
          <div className="md:order-1">
            <h2 className="text-tinta text-2xl md:text-3xl font-heading font-semibold mb-5 tracking-tight">
              Rigor clínico y marco ético
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-marca shrink-0 mt-1" strokeWidth={1.5} />
                <p className="font-serif text-tinta/75 text-base leading-relaxed">
                  Todas las actividades y procesos se rigen por el marco ético y la confidencialidad profesional,
                  garantizando un clima seguro para dialogar con libertad sobre dudas, crisis o inquietudes.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-marca shrink-0 mt-1" strokeWidth={1.5} />
                <p className="font-serif text-tinta/75 text-base leading-relaxed">
                  Basado en evidencia científica y herramientas psicológicas validadas, orientadas a potenciar
                  el bienestar personal y comunitario.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CURSOS Y FORMACIONES PROPIOS — pedido explícito de la minuta: "dentro de
          psicología y fe aclarar que hay oferta de cursos y formaciones para ellos".
          Antes la página solo mostraba charlas, consultas pastorales y supervisión, así
          que quien buscaba formarse en este enfoque no tenía forma de saber que existía. */}
      <section className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-tinta text-2xl md:text-3xl font-heading font-semibold mb-4 tracking-tight">
            También hay cursos y formaciones
          </h2>
          <p className="font-serif text-tinta/75 text-base leading-relaxed max-w-2xl mb-10">
            Psicología y Fe no es solo acompañamiento: tiene su propia oferta de formación,
            con contenido pensado desde esta perspectiva. Como el resto de las propuestas,
            no se compran online — se coordinan después de una consulta.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-2xl border border-border p-7 flex flex-col">
              <BookOpen className="w-7 h-7 text-marca mb-4" strokeWidth={1.5} aria-hidden />
              <h3 className="font-heading font-semibold text-tinta text-lg mb-2 tracking-tight">
                Cursos sobre psicología y fe
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed grow">
                Contenido grabado para recorrer a tu ritmo, sobre el cruce entre salud
                mental y vida espiritual. Abiertos tanto a personas de la comunidad como a
                líderes que quieran entender mejor lo que acompañan.
              </p>
              <Link
                href="/?interes=psicologia_fe#contacto"
                className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-marca hover:underline underline-offset-2"
              >
                Consultar por los cursos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-card rounded-2xl border border-border p-7 flex flex-col">
              <Sparkles className="w-7 h-7 text-marca mb-4" strokeWidth={1.5} aria-hidden />
              <h3 className="font-heading font-semibold text-tinta text-lg mb-2 tracking-tight">
                Formaciones para la comunidad y para profesionales
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed grow">
                Recorridos en grupo con clases en vivo: para equipos pastorales que
                acompañan casos difíciles, y para psicólogos que trabajan con consultantes
                desde una cosmovisión de fe.
              </p>
              <Link
                href="/?interes=psicologia_fe#contacto"
                className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-marca hover:underline underline-offset-2"
              >
                Consultar por las formaciones <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Landing aparte para líderes e iglesias: sitio estático en landing-pastoral/. */}
          <a
            href="https://psicologiapastoral.com.ar/"
            className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-crema p-7 transition-colors hover:border-marca"
          >
            <span>
              <span className="block font-heading font-semibold text-tinta text-lg mb-1 tracking-tight">
                Psicología Pastoral
              </span>
              <span className="block text-sm text-muted-foreground leading-relaxed">
                Formación, talleres y capacitaciones para líderes, pastores e iglesias.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-semibold text-marca">
              Ver la página <ArrowRight className="w-4 h-4" aria-hidden />
            </span>
          </a>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-hero">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-tinta text-2xl md:text-3xl font-heading font-semibold mb-4 tracking-tight">
            ¿Querés coordinar una charla, consulta o supervisión?
          </h2>
          <p className="font-serif text-texto text-base leading-relaxed mb-8">
            Completá el formulario de contacto indicando tu interés y Elias se pondrá en contacto con vos.
          </p>
          <Link
            href="/?interes=psicologia_fe#contacto"
            className="inline-flex items-center gap-2 bg-marca text-crema px-8 py-3.5 rounded-full font-medium text-base transition-colors hover:bg-marca-hondo"
          >
            Quiero más información <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <PieSitio />
    </main>
  )
}
