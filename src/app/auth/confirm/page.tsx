import { redirect } from 'next/navigation'
import { confirmarAcceso } from './actions'
import { MarcoIngreso, TituloIngreso } from '@/components/MarcoIngreso'
import { Button } from '@/components/ui/button'

type Props = {
  searchParams: Promise<{ token_hash?: string; type?: string; next?: string }>
}

// GET solo muestra este botón, nunca verifica el token — así un escaneo automático de
// links (Outlook/Microsoft Safe Links y similares hacen GET a cada link de un mail antes
// de que el usuario lo abra) no quema el token de un solo uso antes de que la persona
// llegue a tocarlo. La verificación real pasa recién en confirmarAcceso, disparada por un
// submit real del formulario (POST), algo que un escaneo pasivo no hace.
export default async function ConfirmarAccesoPage({ searchParams }: Props) {
  const { token_hash, type, next } = await searchParams

  if (!token_hash || !type) {
    redirect('/login?error=enlace_invalido')
  }

  return (
    <MarcoIngreso>
      <TituloIngreso titulo="Confirmá tu acceso" />
      <p className="mt-3 text-sm text-muted-foreground">
        Por seguridad, confirmá manualmente para activar tu enlace.
      </p>
      <form action={confirmarAcceso} className="mt-5">
        <input type="hidden" name="token_hash" value={token_hash} />
        <input type="hidden" name="type" value={type} />
        <input type="hidden" name="next" value={next ?? ''} />
        <Button type="submit" size="lg" className="h-12 w-full">
          Continuar
        </Button>
      </form>
    </MarcoIngreso>
  )
}
