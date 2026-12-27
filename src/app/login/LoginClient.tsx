'use client'

import { useState, useTransition } from 'react'
import { login } from './actions'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MarcoIngreso, TituloIngreso } from '@/components/MarcoIngreso'
import { Loader2, MailWarning } from 'lucide-react'
import Link from 'next/link'

type Props = {
  /** El enlace del email venció o ya se usó — lo manda /auth/confirm. */
  enlaceInvalido?: boolean
}

export function LoginClient({ enlaceInvalido = false }: Props) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [verClave, setVerClave] = useState(false)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setErrorMsg(null)

    startTransition(async () => {
      const result = await login(formData)
      if (result?.error) {
        setErrorMsg(result.error)
      }
    })
  }

  return (
    <MarcoIngreso>
      <TituloIngreso
        saludo="Qué bueno volver a verte"
        titulo="Entrá a tu espacio"
        volver={{ href: '/', etiqueta: 'Volver a la portada' }}
      />

      {/* Quien llega acá desde un enlace vencido no tiene contraseña todavía: sin este
          cartel, el formulario de abajo le pide algo que nunca creó y no hay nada en
          pantalla que explique qué pasó ni cómo salir. */}
      {enlaceInvalido && (
        <div role="status" className="mt-5 rounded-xl border border-marca/50 bg-muted p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-tinta">
            <MailWarning className="size-4 shrink-0 text-marca" aria-hidden />
            El enlace del email ya no sirve
          </p>
          <p className="mt-2 leading-relaxed text-texto">
            Los enlaces de acceso vencen al poco tiempo por seguridad, y también dejan de
            funcionar si ya se usaron. Pedí uno nuevo y vas a poder crear tu contraseña.
          </p>
          <Link href="/recuperar-contrasena" className="mt-3 inline-block font-semibold text-marca underline underline-offset-2 hover:no-underline">
            Pedir un enlace nuevo →
          </Link>
        </div>
      )}

      <form action={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-tinta">Correo electrónico</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required disabled={isPending} />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-tinta">Contraseña</Label>
            <button
              type="button"
              onClick={() => setVerClave((v) => !v)}
              aria-controls="password"
              aria-pressed={verClave}
              className="-my-2 min-h-8 text-sm font-medium text-marca hover:underline"
            >
              {verClave ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          <Input id="password" name="password" type={verClave ? 'text' : 'password'} autoComplete="current-password" required disabled={isPending} />
        </div>

        <Button type="submit" size="lg" disabled={isPending} className="h-12 w-full">
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Ingresando...
            </>
          ) : (
            'Ingresar'
          )}
        </Button>

        {errorMsg && (
          <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-center text-sm font-medium text-destructive">
            {errorMsg}
          </p>
        )}

        {/* El texto cubre los dos casos a propósito: la misma pantalla la usa quien perdió su
            contraseña y quien nunca llegó a crearla porque su invitación venció. */}
        <Link href="/recuperar-contrasena" className="text-sm font-medium text-marca underline-offset-4 hover:underline">
          ¿Olvidaste tu contraseña o todavía no la creaste?
        </Link>
      </form>
    </MarcoIngreso>
  )
}
