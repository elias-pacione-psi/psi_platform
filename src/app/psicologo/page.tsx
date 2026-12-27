import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { createAdminClient } from '@/utils/supabase/admin'
import { InicioPanel, type EncuentroDelDia } from '@/components/inicio/InicioPanel'
import { cuandoAR, diaAR, fechaLarga, hora } from '@/utils/fecha-ar'

export const metadata = { title: 'Inicio | Elias Pacione' }

type SesionAgenda = {
  id: string
  fecha_hora: string
  tipo: string
  lugar: string | null
  enlace: string | null
  cohorte_id: string | null
  alumnos: { nombre: string | null; link_videollamada: string | null; es_paciente: boolean; es_alumno: boolean } | null
  cohortes: { nombre: string; enlace_videollamada: string | null } | null
}

const quienEs = (s: SesionAgenda) => s.cohortes?.nombre ?? s.alumnos?.nombre ?? 'Sin asignar'

function aEncuentro(s: SesionAgenda): EncuentroDelDia {
  const presencial = s.tipo === 'presencial'
  const soloPaciente = Boolean(s.alumnos?.es_paciente) && !s.alumnos?.es_alumno
  const modalidad = presencial ? `presencial${s.lugar ? ` en ${s.lugar}` : ''}` : 'virtual'
  return {
    id: s.id,
    hora: hora(s.fecha_hora),
    quien: quienEs(s),
    detalle: `${s.cohorte_id ? 'Clase en vivo' : 'Sesión'} · ${modalidad}`,
    // Mismo orden que la agenda: el de la clase, el de la formación y el propio del alumno.
    enlace: s.enlace || s.cohortes?.enlace_videollamada || (presencial ? null : s.alumnos?.link_videollamada ?? null),
    ficha: s.cohorte_id
      ? { href: '/psicologo/cohortes', texto: 'Ver formaciones' }
      : soloPaciente
        ? { href: '/psicologo/pacientes', texto: 'Ver pacientes' }
        : { href: '/psicologo/alumnos', texto: 'Ver alumnos' },
  }
}

export default async function PsicologoHomePage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: perfil } = await supabase.from('alumnos').select('rol').eq('id', user.id).single()

  // El layout ya redirige a quien no sea psicólogo, pero acá abajo se lee con
  // service-role (solicitudes_registro no tiene policy de lectura): un permiso que salta
  // RLS no puede depender solo del gating de render.
  if (perfil?.rol !== 'psicologo') redirect('/alumno')

  const supabaseAdmin = createAdminClient()
  const ahora = new Date()
  const hoy = diaAR(ahora)

  const [{ count: entregas }, { count: solicitudes }, { data: agenda, error }] = await Promise.all([
    supabase.from('entregas').select('*', { count: 'exact', head: true }).eq('estado', 'entregada'),
    supabaseAdmin.from('solicitudes_registro').select('*', { count: 'exact', head: true }).eq('estado', 'pendiente'),
    supabase
      .from('agenda_sesiones')
      .select('id, fecha_hora, tipo, lugar, enlace, cohorte_id, alumnos(nombre, link_videollamada, es_paciente, es_alumno), cohortes(nombre, enlace_videollamada)')
      .gte('fecha_hora', new Date(`${hoy}T00:00:00-03:00`).toISOString())
      .order('fecha_hora', { ascending: true })
      .limit(50),
  ])
  if (error) console.error('Inicio del panel: no se pudo leer la agenda:', error.message)

  const sesiones = (agenda ?? []) as unknown as SesionAgenda[]
  const siguiente = sesiones.find((s) => diaAR(s.fecha_hora) > hoy)

  return (
    <InicioPanel
      fecha={fechaLarga(ahora).replace(',', '').replace(/^./, (c) => c.toUpperCase())}
      encuentros={sesiones.filter((s) => diaAR(s.fecha_hora) === hoy).map(aEncuentro)}
      proximo={siguiente ? { cuando: cuandoAR(siguiente.fecha_hora, ahora), quien: quienEs(siguiente) } : null}
      entregas={entregas ?? 0}
      solicitudes={solicitudes ?? 0}
    />
  )
}
