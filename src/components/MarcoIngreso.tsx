import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { DibujoConsultorio } from '@/components/DibujoConsultorio'
import { ThemeToggle } from '@/components/ThemeToggle'

// Marco común de las pantallas de acceso (ingreso, recuperar y crear contraseña, alta de
// cuenta y confirmación): banda teñida con el dibujo, marca y tema arriba, la caja con el
// contenido y el link de privacidad abajo.
export function MarcoIngreso({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-hero px-4 py-8 font-sans">
      <DibujoConsultorio />
      <div className="relative z-10 flex w-full max-w-[440px] flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <BrandLogo href="/" />
          <ThemeToggle />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">{children}</div>
        <p className="text-center text-[13px]">
          <Link href="/privacidad" className="text-muted-foreground underline underline-offset-[3px] hover:text-tinta">
            Política de privacidad
          </Link>
        </p>
      </div>
    </main>
  )
}

type TituloProps = {
  titulo: string
  saludo?: string
  volver?: { href: string; etiqueta: string }
}

// Encabezado de la caja: flecha de volver (opcional), saludo en itálica y título.
export function TituloIngreso({ titulo, saludo, volver }: TituloProps) {
  return (
    <div className={volver ? '-ml-3 flex items-start gap-1.5' : undefined}>
      {volver && (
        <Link
          href={volver.href}
          aria-label={volver.etiqueta}
          className="inline-grid size-11 shrink-0 place-items-center rounded-full text-tinta hover:bg-muted"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
      )}
      <div>
        {saludo && <p className="font-serif text-lg italic leading-snug text-muted-foreground">{saludo}</p>}
        <h1 className="text-[1.875rem] font-semibold leading-tight text-tinta sm:text-[2.125rem]">{titulo}</h1>
      </div>
    </div>
  )
}
