import { createClient } from '@/utils/supabase/server'
import { firmarUrlsRecursos } from '@/utils/supabase/recursos'
import { asegurarCarpetasBibliotecaR2, sincronizarBibliotecaR2 } from '@/utils/supabase/biblioteca-r2'
import { BibliotecaAdminClient } from './BibliotecaAdminClient'
import { redirect } from 'next/navigation'

export const metadata = { title: 'Biblioteca | Elias Pacione' }

export default async function AdminBibliotecaPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: perfil } = await supabase
    .from('alumnos')
    .select('rol')
    .eq('id', user.id)
    .single()

  if (perfil?.rol !== 'psicologo') redirect('/alumno')

  // Espejo de la carpeta "Biblioteca R2" del bucket antes de leer: así lo que se subió
  // desde Disco Duro (o directo desde el panel de Cloudflare) ya está acá. Best-effort —
  // si el bucket no responde, se muestra lo que haya en la tabla.
  await asegurarCarpetasBibliotecaR2()
  const sincronizacion = await sincronizarBibliotecaR2(supabase)
  if ('error' in sincronizacion) {
    console.error('No se pudo sincronizar la carpeta Biblioteca R2:', sincronizacion.error)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let recursos: any[] = []
  try {
    // Esta vista muestra solo los PDF que se sincronizaron desde la carpeta espejo
    // "Biblioteca R2/" (tipo_contenido = 'r2_pdf', ver SECCIONES_BIBLIOTECA_R2 en
    // utils/r2-marcador.ts) — audios, videos, otros recursos y lo cargado a mano con
    // "Añadir material" quedan fuera de esta vista a pedido de Lucas.
    const { data } = await supabase
      .from('biblioteca_recursos')
      .select('*, recursos_asignados(alumno_id)')
      .eq('tipo_contenido', 'r2_pdf')
      .order('created_at', { ascending: false })
    if (data) recursos = data
  } catch (err) {
    console.error("No se pudo cargar la biblioteca. ¿La tabla fue creada?", err)
  }

  // Para el botón "Abrir": los archivos del bucket privado necesitan URL firmada
  const recursosFirmados = await firmarUrlsRecursos(recursos)
  // Conservamos el path original para editar/asignar sin romper la referencia
  const recursosParaCliente = recursos.map((r, i) => ({ ...r, url_abrible: recursosFirmados[i].url_recurso }))

  // Alumnos y pacientes: los dos reciben material de Biblioteca por la misma tabla
  // (recursos_asignados), así que el diálogo de accesos los lista juntos.
  const { data: alumnos } = await supabase
    .from('alumnos')
    .select('id, nombre, email, es_alumno, es_paciente')
    .eq('estado', 'activo')
    .or('es_alumno.eq.true,es_paciente.eq.true')
    .order('nombre', { ascending: true })

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-heading font-semibold text-tinta">Biblioteca</h1>
        <p className="text-muted-foreground mt-2 font-sans">
          Libros: los PDF que subiste a la carpeta{' '}
          <span className="font-mono text-tinta">Biblioteca R2</span> desde Disco Duro. El
          material de cada curso se administra desde el curso, no desde acá.
        </p>
        <p className="text-muted-foreground mt-2 font-sans text-sm">
          Solo falta darle acceso a los alumnos o pacientes con el botón de accesos.
        </p>
      </div>

      <BibliotecaAdminClient recursos={recursosParaCliente} alumnos={alumnos || []} />
    </div>
  )
}
