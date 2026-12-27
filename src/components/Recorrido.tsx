import { cn } from '@/lib/utils'

export type Estacion = { id: string; titulo: string; completo: boolean }

// Avance de un programa como una línea de estaciones: una por módulo, las completas
// pintadas y la actual más grande.
export function Recorrido({ estaciones, actual }: { estaciones: Estacion[]; actual: number }) {
  return (
    <ol aria-label="Avance del programa" className="flex overflow-x-auto pb-1 pt-3.5 [scrollbar-width:none]">
      {estaciones.map((estacion, i) => {
        const esActual = i === actual && !estacion.completo
        return (
          <li
            key={estacion.id}
            title={estacion.titulo}
            aria-current={esActual ? 'step' : undefined}
            className="relative flex min-h-16 min-w-[52px] flex-1 flex-col items-center gap-2.5"
          >
            {i > 0 && (
              <span aria-hidden className={cn('absolute left-0 top-3 h-1 w-1/2', estacion.completo || esActual ? 'bg-marca' : 'bg-border')} />
            )}
            {i < estaciones.length - 1 && (
              <span aria-hidden className={cn('absolute right-0 top-3 h-1 w-1/2', estacion.completo ? 'bg-marca' : 'bg-border')} />
            )}
            <span
              aria-hidden
              className={cn(
                'relative z-10 size-7 shrink-0 rounded-full',
                estacion.completo && 'bg-marca',
                esActual && '-my-[5px] size-[38px] border-8 border-marca bg-card',
                !estacion.completo && !esActual && 'border-4 border-border bg-card',
              )}
            />
            <span className={cn('text-[13px]', esActual ? 'font-semibold text-tinta' : 'text-muted-foreground')}>
              {i + 1}
              <span className="sr-only">
                : {estacion.titulo} ({estacion.completo ? 'completo' : esActual ? 'en curso' : 'pendiente'})
              </span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
