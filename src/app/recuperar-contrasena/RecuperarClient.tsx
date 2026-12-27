'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from 'lucide-react'
import { MarcoIngreso, TituloIngreso } from '@/components/MarcoIngreso'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'

export function RecuperarClient() {
  const [isPending, setIsPending] = useState(false)
  const [successMsg, setSuccessMsg] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)
    setErrorMsg(null)
    setSuccessMsg(false)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string

    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/confirm?type=recovery&next=/configurar-password`
    })

    if (error) {
      setErrorMsg('No se pudo enviar el enlace. Verificá el correo e intentá de nuevo.')
    } else {
      setSuccessMsg(true)
    }

    setIsPending(false)
  }

  return (
    <MarcoIngreso>
      <TituloIngreso titulo="Recuperar contraseña" volver={{ href: '/login', etiqueta: 'Volver al inicio de sesión' }} />
      {/* Cubre los dos casos: acá llega tanto quien olvidó su contraseña como quien
          nunca llegó a crearla porque su enlace de invitación venció. */}
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Ingresá tu email y te mandamos un enlace para crear una contraseña nueva.
        Sirve igual si es tu primera vez y todavía no tenés una.
      </p>

      {successMsg ? (
        <div className="mt-5 space-y-4">
          <p role="status" className="rounded-xl border border-marca/50 bg-muted p-4 text-sm text-tinta">
            ¡Enlace enviado! Revisá tu bandeja de entrada (o la carpeta de spam).
          </p>
          <Link href="/login" className="inline-block text-sm font-medium text-marca underline underline-offset-4">
            Volver al inicio de sesión
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-tinta">Correo electrónico</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required disabled={isPending} />
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {errorMsg}
            </p>
          )}

          <Button type="submit" size="lg" disabled={isPending} className="h-12 w-full">
            {isPending ? <Loader2 className="size-4 animate-spin" aria-label="Enviando" /> : 'Enviar enlace de recuperación'}
          </Button>
        </form>
      )}
    </MarcoIngreso>
  )
}
