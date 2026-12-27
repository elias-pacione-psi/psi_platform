import Link from 'next/link'
import { BrandMark } from '@/components/BrandMark'
import { cn } from '@/lib/utils'

// Lockup horizontal del brandbook: isotipo a la izquierda, "Elias Pacione" en
// Poppins y el claim en serif debajo. El isotipo es apaisado (~1.5:1), por eso
// va en una caja ancha y no dentro de un círculo.
export function BrandLogo({ href = '/alumno', className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn('flex shrink-0 items-center gap-2 rounded-lg transition-opacity hover:opacity-80 sm:gap-3', className)}
    >
      <BrandMark className="h-7 w-[42px] shrink-0 text-tinta sm:h-[34px] sm:w-[52px]" />
      <span className="flex flex-col leading-tight">
        <span className="whitespace-nowrap font-sans text-base font-semibold tracking-tight text-tinta sm:text-lg">
          Elias Pacione
        </span>
        <span className="whitespace-nowrap font-serif text-[11px] text-muted-foreground sm:text-[12.5px]">
          Psicología con sentido.
        </span>
      </span>
    </Link>
  )
}
