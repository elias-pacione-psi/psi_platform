import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { InicioAlumno } from '@/components/inicio/InicioAlumno'
import { RecomendacionCursos } from '@/components/RecomendacionCursos'
import { diaAR } from '@/utils/fecha-ar'
import { cargarAvance, cargarEncuentros, cargarMateriales } from './datos-inicio'

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AlumnoHomePage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: perfil } = await supabase.from('alumnos').select('rol, nombre, link_videollamada, es_alumno, es_paciente').eq('id', user.id).single()
  const esPsicologo = perfil?.rol === 'psicologo'
  // Quien es SÓLO paciente no cursa nada: no se le muestran programas ni se le recomiendan
  // cursos, y lo que tiene agendado es una sesión, no una clase. Si además es alumno ve la
  // vista completa, que ya cubre las dos cosas.
  const soloPaciente = Boolean(perfil?.es_paciente) && !perfil?.es_alumno

  const ahora = new Date()
  const hoy = diaAR(ahora)
  const mesActual = hoy.slice(0, 7)

  // Desde el primer día del mes: los pasados solo se usan para pintar el calendario.
  const [encuentros, avance, biblioteca] = await Promise.all([
    cargarEncuentros(supabase, new Date(`${mesActual}-01T00:00:00-03:00`)),
    cargarAvance(supabase, user.id, esPsicologo),
    cargarMateriales(supabase, user.id, esPsicologo),
  ])

  const diasDelMes = (dias: string[]) => dias.filter((d) => d.startsWith(mesActual)).map((d) => Number(d.slice(8)))

  return (
    <InicioAlumno
      nombre={perfil?.nombre?.split(' ')[0] || 'Alumno'}
      soloPaciente={soloPaciente}
      ahora={ahora.toISOString()}
      // Un encuentro en curso sigue contando como próximo, para poder entrar tarde.
      proximos={encuentros.filter((e) => e.fin >= ahora.getTime())}
      salaPropia={perfil?.link_videollamada ?? (esPsicologo ? 'https://meet.google.com' : null)}
      {...avance}
      {...biblioteca}
      calendario={{
        anio: Number(hoy.slice(0, 4)),
        mes: Number(hoy.slice(5, 7)),
        hoy: Number(hoy.slice(8)),
        clases: diasDelMes(encuentros.map((e) => diaAR(e.inicio))),
        vencimientos: diasDelMes(avance.vencimientos),
      }}
    >
      {/* Cuenta recién creada desde la compra de un ebook: sin programas asignados, ahí es
          donde la recomendación de cursos tiene sentido. */}
      {!esPsicologo && !soloPaciente && avance.cantidadProgramas === 0 && (
        <div className="rounded-2xl border border-border bg-card px-5 pb-5">
          <RecomendacionCursos />
        </div>
      )}
    </InicioAlumno>
  )
}
