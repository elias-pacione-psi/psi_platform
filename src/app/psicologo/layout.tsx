import { Encabezado } from '@/components/Encabezado'
import { ContenidoApp } from '@/components/ContenidoApp'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: alumno } = await supabase
    .from('alumnos')
    .select('rol')
    .eq('id', user.id)
    .single()

  if (!alumno || alumno.rol !== 'psicologo') {
    redirect('/alumno')
  }

  return (
    <div className="flex min-h-screen flex-col bg-crema">
      <Encabezado esPsicologo />
      <main className="flex-1">
        <ContenidoApp>{children}</ContenidoApp>
      </main>
    </div>
  )
}
