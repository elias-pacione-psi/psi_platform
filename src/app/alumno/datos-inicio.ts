import type { createClient } from '@/utils/supabase/server'
import type { Encuentro, Material, ProgramaActual, Tarea } from '@/components/inicio/InicioAlumno'
import { diaAR, fechaConDia } from '@/utils/fecha-ar'

// Consultas del inicio del alumno. Todas van con la sesión del usuario (RLS) y solo leen
// progreso educativo: lecciones completadas, quizzes aprobados y entregas. Lo que se
// filtra por `uid` es a propósito: el psicólogo, en la vista previa, puede leer lo de todos.
type Supabase = Awaited<ReturnType<typeof createClient>>

export async function cargarEncuentros(supabase: Supabase, desde: Date): Promise<(Encuentro & { fin: number })[]> {
  const { data, error } = await supabase
    .from('agenda_sesiones')
    .select('id, fecha_hora, duracion_minutos, cohorte_id, tipo, lugar, enlace, cohortes(enlace_videollamada)')
    .gte('fecha_hora', desde.toISOString())
    .order('fecha_hora', { ascending: true })
    .limit(200)
  if (error) console.error('Inicio del alumno: no se pudo leer la agenda:', error.message)

  return (data ?? []).map((s) => {
    const cohorte = s.cohortes as unknown as { enlace_videollamada: string | null } | null
    return {
      id: s.id,
      inicio: s.fecha_hora,
      fin: new Date(s.fecha_hora).getTime() + (s.duracion_minutos ?? 60) * 60_000,
      clase: Boolean(s.cohorte_id),
      presencial: s.tipo === 'presencial',
      lugar: s.lugar,
      // El de la clase y, si no tiene, el de la formación (mismo orden que la agenda).
      enlace: s.enlace || cohorte?.enlace_videollamada || null,
    }
  })
}

type Leccion = {
  id: string
  programa_id: string
  modulo_id: string
  titulo: string
  tipo_contenido: string
  fecha_limite: string | null
}

export type AvanceAlumno = {
  programa: ProgramaActual | null
  cantidadProgramas: number
  tareas: Tarea[]
  vencimientos: string[]
}

export async function cargarAvance(supabase: Supabase, uid: string, esPsicologo: boolean): Promise<AvanceAlumno> {
  const filas = esPsicologo
    ? (await supabase.from('programas').select('id, titulo').order('created_at', { ascending: false })).data ?? []
    : ((await supabase.from('programas_asignados').select('programas(id, titulo)').eq('alumno_id', uid)).data ?? [])
        .map((f) => f.programas as unknown as { id: string; titulo: string } | null)
        .filter((p): p is { id: string; titulo: string } => Boolean(p))
  if (filas.length === 0) return { programa: null, cantidadProgramas: 0, tareas: [], vencimientos: [] }

  const ids = filas.map((p) => p.id)
  const [{ data: modulos }, { data: leccionesData }, { data: progreso }, { data: aprobados }, { data: entregas }] =
    await Promise.all([
      supabase.from('modulos').select('id, programa_id, titulo').in('programa_id', ids)
        .order('orden', { ascending: true }).order('created_at', { ascending: true }),
      supabase.from('lecciones').select('id, programa_id, modulo_id, titulo, tipo_contenido, fecha_limite').in('programa_id', ids)
        .order('orden', { ascending: true }).order('created_at', { ascending: true }),
      supabase.from('progreso_lecciones').select('leccion_id, completado_at').eq('alumno_id', uid).eq('completado', true),
      supabase.from('quiz_intentos').select('leccion_id').eq('alumno_id', uid).eq('aprobado', true),
      supabase.from('entregas').select('leccion_id').eq('alumno_id', uid),
    ])

  const lecciones = (leccionesData ?? []) as Leccion[]
  const completadas = new Map((progreso ?? []).map((p) => [p.leccion_id as string, (p.completado_at as string | null) ?? '']))
  const quizAprobado = new Set((aprobados ?? []).map((q) => q.leccion_id as string))
  const entregada = new Set((entregas ?? []).map((e) => e.leccion_id as string))
  const hecha = (l: Leccion) => completadas.has(l.id) || quizAprobado.has(l.id)

  // Programa a mostrar: entre los que tienen algo pendiente, el de actividad más reciente.
  const resumen = filas.map((p) => {
    const propias = lecciones.filter((l) => l.programa_id === p.id && l.tipo_contenido !== 'entrega')
    return {
      ...p,
      pendientes: propias.filter((l) => !hecha(l)).length,
      ultima: propias.reduce((max, l) => ((completadas.get(l.id) ?? '') > max ? completadas.get(l.id)! : max), ''),
    }
  })
  const porActividad = [...resumen].sort((a, b) => b.ultima.localeCompare(a.ultima))
  const elegido = porActividad.find((p) => p.pendientes > 0) ?? porActividad[0]

  const propios = (modulos ?? []).filter((m) => m.programa_id === elegido.id)
  const porModulo = propios.map((m) => {
    const items = lecciones.filter((l) => l.modulo_id === m.id && l.tipo_contenido !== 'entrega')
    return { id: m.id as string, titulo: m.titulo as string, items, faltan: items.filter((l) => !hecha(l)) }
  })
  const pendiente = porModulo.findIndex((m) => m.faltan.length > 0)
  const actual = pendiente === -1 ? Math.max(porModulo.length - 1, 0) : pendiente

  const programa: ProgramaActual | null = porModulo.length === 0 ? null : {
    id: elegido.id,
    titulo: elegido.titulo,
    estaciones: porModulo.map((m) => ({ id: m.id, titulo: m.titulo, completo: m.items.length > 0 && m.faltan.length === 0 })),
    actual,
    terminado: pendiente === -1 && porModulo.some((m) => m.items.length > 0),
    siguienteLeccionId: porModulo[actual]?.faltan[0]?.id ?? null,
  }

  const enlaceA = (l: Leccion) => `/alumno/programas/${l.programa_id}/leccion/${l.id}`
  const hoy = new Date()

  // Entregas sin hacer: primero las que tienen fecha, de la más urgente en adelante.
  const trabajos = lecciones
    .filter((l) => l.tipo_contenido === 'entrega' && !entregada.has(l.id))
    .sort((a, b) => (a.fecha_limite ?? '9999').localeCompare(b.fecha_limite ?? '9999'))
  const tareas: Tarea[] = [
    ...trabajos.map((l) => ({
      id: l.id,
      titulo: l.titulo,
      tipo: 'entrega' as const,
      href: enlaceA(l),
      detalle: !l.fecha_limite
        ? 'Sin fecha límite'
        : `${new Date(l.fecha_limite) < hoy ? 'Venció el' : 'Entregá antes del'} ${fechaConDia(l.fecha_limite)}`,
    })),
    // Quizzes del módulo en curso todavía sin aprobar.
    ...(porModulo[actual]?.faltan ?? [])
      .filter((l) => l.tipo_contenido === 'quiz')
      .map((l) => ({ id: l.id, titulo: l.titulo, tipo: 'quiz' as const, href: enlaceA(l), detalle: 'Se aprueba con 70%' })),
  ].slice(0, 4)

  return {
    programa,
    cantidadProgramas: filas.length,
    tareas,
    vencimientos: trabajos.flatMap((l) => (l.fecha_limite ? [diaAR(l.fecha_limite)] : [])),
  }
}

type Recurso = { id: string; titulo: string; tipo_contenido: string; created_at: string }

const tipoDe = (contenido: string): Material['tipo'] =>
  contenido.includes('pdf') ? 'PDF' : contenido.includes('audio') ? 'Audio' : contenido.includes('video') ? 'Video' : 'Material'

// Lo asignado a mano más lo que llega por las formaciones (cohortes_recursos), sin
// repetir. Mismo criterio que la página de Biblioteca.
export async function cargarMateriales(supabase: Supabase, uid: string, esPsicologo: boolean) {
  const campos = 'id, titulo, tipo_contenido, created_at'
  let recursos: Recurso[] = []

  if (esPsicologo) {
    const { data } = await supabase.from('biblioteca_recursos').select(campos)
    recursos = data ?? []
  } else {
    const [{ data: directos }, { data: inscripciones }] = await Promise.all([
      supabase.from('biblioteca_recursos').select(`${campos}, recursos_asignados!inner(alumno_id)`).eq('recursos_asignados.alumno_id', uid),
      supabase.from('cohortes_alumnos').select('cohorte_id').eq('alumno_id', uid),
    ])
    recursos = (directos ?? []) as Recurso[]

    const cohortes = (inscripciones ?? []).map((i) => i.cohorte_id as string)
    if (cohortes.length > 0) {
      // Si la tabla puente todavía no existe, queda solo lo asignado a mano.
      const { data: puente, error } = await supabase.from('cohortes_recursos').select('recurso_id').in('cohorte_id', cohortes)
      const extra = error ? [] : (puente ?? []).map((p) => p.recurso_id as string)
      if (extra.length > 0) {
        const { data } = await supabase.from('biblioteca_recursos').select(campos).in('id', extra)
        const ya = new Set(recursos.map((r) => r.id))
        recursos = [...recursos, ...(data ?? []).filter((r) => !ya.has(r.id))]
      }
    }
  }

  const materiales: Material[] = [...recursos]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 3)
    .map((r) => ({ id: r.id, titulo: r.titulo, tipo: tipoDe(r.tipo_contenido) }))

  return { materiales, cantidadMateriales: recursos.length }
}
