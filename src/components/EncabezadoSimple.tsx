import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Encabezado de las páginas sueltas (legales, ficha de un ebook, estado de un pedido):
// marca, tema y un "volver" que en el teléfono queda solo como flecha.
export function EncabezadoSimple({ volver }: { volver: { href: string; texto: string } }) {
  return (
    <header className="w-full border-b border-border bg-crema px-4 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
        <BrandLogo href="/" />
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link href={volver.href} className={cn(buttonVariants({ variant: 'outline' }), 'max-sm:size-10 max-sm:px-0')}>
            <ArrowLeft className="size-4" aria-hidden />
            <span className="max-sm:sr-only">{volver.texto}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
