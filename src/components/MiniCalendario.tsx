import { cn } from '@/lib/utils'

export type Mes = {
  anio: number
  /** 1 = enero. */
  mes: number
  /** Día del mes que es hoy en Argentina. */
  hoy: number
  clases: number[]
  vencimientos: number[]
}

const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

// Vista del mes en chico para el inicio del alumno: qué días hay encuentro y cuándo vence
// una tarea. La agenda completa vive en /alumno/agenda.
export function MiniCalendario({ anio, mes, hoy, clases, vencimientos }: Mes) {
  // Todo en UTC: acá solo se arma una grilla de días, sin horas que puedan correrla.
  const primero = new Date(Date.UTC(anio, mes - 1, 1))
  const huecos = (primero.getUTCDay() + 6) % 7
  const cantidad = new Date(Date.UTC(anio, mes, 0)).getUTCDate()

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {DIAS.map((dia, i) => (
          <span key={i} aria-hidden className="pb-1 text-[11px] text-muted-foreground">
            {dia}
          </span>
        ))}
        {Array.from({ length: huecos }, (_, i) => (
          <span key={`hueco-${i}`} />
        ))}
        {Array.from({ length: cantidad }, (_, i) => {
          const numero = i + 1
          const clase = clases.includes(numero)
          const vence = vencimientos.includes(numero)
          return (
            <span
              key={numero}
              aria-current={numero === hoy ? 'date' : undefined}
              className={cn(
                'mx-auto grid size-9 place-items-center rounded-full text-tinta',
                numero === hoy && 'bg-muted font-semibold',
                clase && 'bg-marca font-semibold text-crema',
                vence && 'font-semibold ring-2 ring-inset',
                vence && (clase ? 'ring-tinta' : 'ring-marca'),
              )}
            >
              {numero}
              {(clase || vence) && (
                <span className="sr-only">
                  : {[clase && 'encuentro', vence && 'vence una tarea'].filter(Boolean).join(' y ')}
                </span>
              )}
            </span>
          )
        })}
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full bg-marca" />
          Encuentro
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full ring-2 ring-inset ring-marca" />
          Vence una tarea
        </span>
      </p>
    </div>
  )
}
