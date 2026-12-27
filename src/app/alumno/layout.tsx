import { Encabezado } from '@/components/Encabezado'
import { ContenidoApp } from '@/components/ContenidoApp'
import { createClient } from '@/utils/supabase/server'

export default async function AlumnoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let userRole = 'alumno'
  let soloPaciente = false
  if (user) {
    const { data: alumno } = await supabase
      .from('alumnos')
      .select('rol, estado, es_alumno, es_paciente')
      .eq('id', user.id)
      .single()

    if (alumno) {
      // Se compara contra 'activo' y no contra 'suspendido': cambiarEstadoAlumno() no
      // borra la fila cuando el estado pasa a 'eliminado', sólo actualiza la columna, así
      // que preguntar por el estado malo dejaba pasar a los eliminados. La lista de
      // estados bloqueados no hay que mantenerla; la de permitidos sí, y es uno solo.
      if (alumno.estado !== 'activo') {
        return (
          <div className="flex h-screen w-full items-center justify-center bg-crema px-6 text-center">
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">Tu cuenta no está activa. Comunicate con tu psicólogo.</h1>
          </div>
        )
      }
      userRole = alumno.rol || 'alumno'
      // Menú reducido sólo para quien es paciente y NADA más. Quien además cursa una
      // formación necesita el menú completo: el de paciente le escondería sus programas.
      soloPaciente = Boolean(alumno.es_paciente) && !alumno.es_alumno
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-crema">
      <Encabezado esPsicologo={userRole === 'psicologo'} soloPaciente={soloPaciente} />
      <main className="flex-1">
        <ContenidoApp>{children}</ContenidoApp>
      </main>
    </div>
  )
}
