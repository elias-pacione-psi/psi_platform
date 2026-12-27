'use client'

import { useState, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { crearSolicitud } from './actions'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { LABEL_INTERES } from '@/utils/taxonomia-labels'
import { Loader2, CheckCircle2 } from 'lucide-react'

// Mismo orden en el que aparecen los botones de la nav (page.tsx), menos "otro": ese
// solo lo ve quien entra directo al formulario sin pasar por un botón puntual.
const OPCIONES_INTERES = ['curso', 'formacion', 'supervision', 'terapia_individual', 'psicologia_fe', 'otro'] as const

export function LandingClient() {
  const [isPending, startTransition] = useTransition()
  const searchParams = useSearchParams()

  // Los botones "Cursos"/"Formaciones"/etc. de la nav traen `?interes=curso` y bajan
  // hasta acá: el desplegable llega preseleccionado para no hacer que la persona elija
  // de nuevo algo que ya dijo con el botón que tocó. Se deriva en el render (no en un
  // efecto que llame a setState) porque es un espejo de la URL en el primer render, no
  // un efecto secundario; el `key` de abajo fuerza a re-derivar si cambia el query sin
  // desmontar la página (clickear un botón de nav distinto estando ya en "/").
  const desdeUrl = searchParams.get('interes')
  const interesInicial = desdeUrl && (OPCIONES_INTERES as readonly string[]).includes(desdeUrl) ? desdeUrl : ''
  const [interes, setInteres] = useState(interesInicial)

  // Lo enviado queda en pantalla hasta que la persona decida hacer otra consulta. Antes
  // esto era sólo un toast: se desvanecía solo y no quedaba ningún rastro de que la
  // solicitud había salido ni de sobre qué era. Fue el primer pedido del feedback
  // ("agregar página de respuesta... porque si no uno después se olvida").
  const [enviado, setEnviado] = useState<{ nombre: string; email: string; interes: string } | null>(null)

  async function handleSubmit(formData: FormData) {
    // Se leen antes de la action porque después el formulario se desmonta.
    const nombre = ((formData.get('nombre') as string | null) ?? '').trim()
    const email = ((formData.get('email') as string | null) ?? '').trim()
    const interesElegido = (formData.get('interes') as string | null) ?? ''

    startTransition(async () => {
      const result = await crearSolicitud(formData)
      if (result?.error) {
        toast.error(result.error)
      } else {
        setEnviado({ nombre, email, interes: interesElegido })
      }
    })
  }

  function nuevaConsulta() {
    setEnviado(null)
    setInteres('')
  }

  return (
    <section id="contacto" className="mx-auto w-full max-w-[860px] px-5 pb-20 pt-3">
      <h2 className="text-[1.75rem] font-semibold text-tinta sm:text-4xl">Consultas</h2>
      <p className="mb-7 mt-2.5 leading-relaxed text-texto">
        Contanos qué te interesa y coordinamos los próximos pasos: una formación, un espacio
        de supervisión o el inicio de tu proceso terapéutico.
      </p>

      {enviado ? (
        <div className="flex flex-col items-start gap-3" role="status">
          <CheckCircle2 className="size-12 text-marca" aria-hidden />
          <h3 className="text-2xl font-semibold text-tinta">
            ¡Gracias{enviado.nombre ? `, ${enviado.nombre.split(' ')[0]}` : ''}!
          </h3>
          <p className="max-w-lg leading-relaxed text-texto">
            Recibimos tu consulta sobre{' '}
            <strong className="font-semibold text-tinta">
              {LABEL_INTERES[enviado.interes] ?? 'lo que nos contaste'}
            </strong>
            . Elias te va a escribir a{' '}
            <strong className="break-all font-semibold text-tinta">{enviado.email}</strong>{' '}
            para coordinar los próximos pasos.
          </p>
          <p className="text-sm text-muted-foreground">
            Si no ves la respuesta en unos días, revisá la carpeta de spam.
          </p>
          <Button type="button" onClick={nuevaConsulta} variant="outline" className="mt-3">
            Hacer otra consulta
          </Button>
        </div>
      ) : (
        <form id="contact-form" action={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="nombre" className="text-tinta">Nombre completo</Label>
              <Input id="nombre" name="nombre" required autoComplete="name" placeholder="Ej: Juan Pérez" disabled={isPending} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-tinta">Correo electrónico</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" placeholder="juan@ejemplo.com" disabled={isPending} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="telefono" className="text-tinta">Teléfono / WhatsApp</Label>
              <Input id="telefono" name="telefono" type="tel" required autoComplete="tel" placeholder="+54 9 11 1234-5678" disabled={isPending} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="interes" className="text-tinta">¿Qué te interesa?</Label>
              {/* <select> nativo y no el Select del design system: acá no hace falta la
                  lógica de opciones dinámicas, y con un formulario público es una fuente
                  menos de JS por cargar antes del primer render. */}
              <select
                key={interesInicial}
                id="interes"
                name="interes"
                required
                value={interes}
                onChange={(e) => setInteres(e.target.value)}
                disabled={isPending}
                className="h-11 w-full rounded-[10px] border-[1.5px] border-input bg-card px-3 text-base text-tinta outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm"
              >
                <option value="" disabled>Elegí una opción</option>
                {OPCIONES_INTERES.map((op) => (
                  <option key={op} value={op}>{LABEL_INTERES[op]}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Sin `required` a propósito: acá alguien puede volcar su motivo de consulta,
              que es un dato sensible de salud, y el art. 7 de la Ley 25.326 dice que nadie
              puede ser obligado a darlos. Con el desplegable de interés ya alcanza para
              responder la consulta. */}
          <div className="space-y-1.5">
            <Label htmlFor="objetivos" className="text-tinta">
              Contanos más <span className="font-normal text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="objetivos"
              name="objetivos"
              className="h-28 resize-y"
              placeholder="Si querés, contanos brevemente qué estás buscando. No hace falta que entres en detalles."
              disabled={isPending}
            />
          </div>

          <Button type="submit" size="lg" disabled={isPending} className="h-12 self-start px-7">
            {isPending ? <Loader2 className="size-5 animate-spin" aria-label="Enviando" /> : 'Enviar solicitud'}
          </Button>

          {/* Deber de información del art. 6 de la Ley 25.326: el titular tiene que saber
              para qué se usan sus datos y cómo ejercer sus derechos ANTES de entregarlos. */}
          <p className="max-w-[62em] text-xs leading-relaxed text-muted-foreground">
            Tus datos se usan únicamente para responder esta consulta y quedan bajo secreto
            profesional. Podés pedir acceder a ellos, corregirlos o borrarlos cuando quieras.{' '}
            <Link href="/privacidad" className="underline underline-offset-2 hover:text-tinta">
              Política de privacidad
            </Link>
            .
          </p>
        </form>
      )}
    </section>
  )
}
