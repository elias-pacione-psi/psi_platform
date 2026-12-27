import Link from 'next/link'
import { BrandMark } from '@/components/BrandMark'
import { cn } from '@/lib/utils'
import { INSTAGRAM_URL } from '@/utils/perfil-profesional'

const LEGALES = [
  { href: '/privacidad', texto: 'Política de privacidad' },
  { href: '/terminos', texto: 'Términos y condiciones' },
  // El "Botón de Arrepentimiento" tiene que estar visible en la home (Resolución
  // 424/2020) para quien compra un ebook: no puede ir escondido dentro de otra página.
  { href: '/arrepentimiento', texto: 'Botón de arrepentimiento' },
]

// Pie común de todas las páginas públicas.
export function PieSitio({ className }: { className?: string }) {
  return (
    <footer className={cn('bg-noche px-6 py-11 text-nieve/75 dark:bg-[#161e23]', className)}>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <BrandMark className="h-[29px] w-11 shrink-0 text-nieve/85" />
          <p className="font-serif text-sm leading-normal">
            Acompañamiento psicológico para
            <br />
            una vida con más equilibrio y propósito.
          </p>
        </div>
        <div className="space-y-2.5 text-sm md:text-right">
          {/* lucide-react 1.x ya no trae íconos de marcas: el de Instagram es SVG propio. */}
          <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1 md:justify-end">
            <span>&copy; {new Date().getFullYear()} Elias Pacione.</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline underline-offset-[3px] hover:text-nieve"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              Instagram
            </a>
            <span className="text-nieve/55">(próximamente YouTube y TikTok)</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 md:justify-end">
            {LEGALES.map(({ href, texto }) => (
              <li key={href}>
                <Link href={href} className="underline underline-offset-[3px] hover:text-nieve">
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
