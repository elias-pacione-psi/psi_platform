import { cn } from '@/lib/utils'

const SILLON = 'M150 528V404q0-26 24-26t24 26v96M198 498h100q14 0 14 14v16H150M192 468h90q16 0 16 18v12M168 528l-12 76M294 528l12 76'

// Dibujo de línea propio (dos sillones enfrentados, la mesa con la taza, una lámpara, una
// ventana y una planta) para el fondo de la portada y del ingreso. Es solo decorativo:
// para sacarlo alcanza con borrar <DibujoConsultorio /> donde se usa.
export function DibujoConsultorio({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full text-tinta opacity-[0.07] sm:opacity-[0.14]',
        className,
      )}
    >
      {/* Piso y lámpara de pie */}
      <path d="M0 604h1200M110 604V330M84 604h52M78 330l14-52h36l14 52z" />
      {/* Los dos sillones: el de la derecha es el mismo, espejado */}
      <path d={SILLON} />
      <path d={SILLON} transform="translate(1200 0) scale(-1 1)" />
      {/* Mesa baja con la taza */}
      <ellipse cx="372" cy="568" rx="46" ry="8" />
      <path d="M372 576v28M354 604h36M359 542h26l-3 18q-10 7-20 0zM385 546q11 1 1 12M366 532q-7-8 0-16M378 532q-7-8 0-16" />
      {/* Ventana */}
      <path d="M998 224h100v132h-100zM1048 224v132M998 290h100" />
      <circle cx="1023" cy="256" r="11" />
      {/* Planta */}
      <path d="M1096 604l-10-46h50l-10 46zM1111 558q-6-34-44-46 2 34 44 46M1111 558q0-38 38-60 4 38-38 60M1111 558q-20-44 0-90 20 42 0 90" />
    </svg>
  )
}
