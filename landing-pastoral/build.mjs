// Genera dist/ (HTML estático + public/) a partir de datos.mjs. Sin dependencias.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import datos from './datos.mjs'

const SITIO = 'https://psicologiapastoral.com.ar/'
const PLATAFORMA = 'https://eliaspacione.com'
const FORMULARIO = `${PLATAFORMA}/?interes=psicologia_fe#contacto`
const INSTAGRAM = 'https://www.instagram.com/psi.eliaspacione/'

const numero = datos.whatsapp.trim()
if (numero && !/^549\d{10}$/.test(numero)) {
  throw new Error(`whatsapp "${numero}" no tiene el formato 549 + área + número (13 dígitos, solo números)`)
}

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const ICONO_WHATSAPP =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.6A8.6 8.6 0 1 1 7.8 19.5z"/><path fill="currentColor" stroke="none" d="M9 8.6c-.3 3 3.4 6.6 6.4 6.4l.8-1.5-2-1-.9.9c-1.2-.5-2.2-1.5-2.7-2.7l.9-.9-1-2z"/></svg>'
const ICONO_MENSAJE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
const ICONO = numero ? ICONO_WHATSAPP : ICONO_MENSAJE

const enlace = (mensaje) =>
  numero
    ? `href="https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}" target="_blank" rel="noopener"`
    : `href="${FORMULARIO}"`

const boton = (texto, mensaje, clase = 'lleno') =>
  `<a class="boton ${clase}" ${enlace(mensaje)}>${ICONO}${esc(texto)}</a>`

const lista = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

const MENSAJE_GENERAL = 'Hola Elias, quiero información sobre Psicología Pastoral.'
const { formacion } = datos

const agenda = datos.agenda.length
  ? `<div class="grilla tres">${datos.agenda
      .map(
        (e) => `<article class="tarjeta">
          <p class="sobre">${esc(e.tipo)} · ${esc(e.fecha)}</p>
          <h3>${esc(e.titulo)}</h3>
          <p class="suave">${esc(e.lugar)}</p>
          ${boton('Anotarme', `Hola Elias, quiero anotarme en "${e.titulo}" (${e.fecha}).`, 'borde')}
        </article>`,
      )
      .join('')}</div>`
  : `<div class="aviso">
      <p><strong>Todavía no hay fechas publicadas.</strong> Escribinos y te avisamos cuando abra la próxima.</p>
      ${boton('Avisame', 'Hola Elias, avisame cuando haya fecha del próximo taller o encuentro.')}
    </div>`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Psicología Pastoral · Elias Pacione',
  url: SITIO,
  image: `${SITIO}img/og.jpg`,
  areaServed: 'AR',
  sameAs: [`${PLATAFORMA}/psicologia-y-fe`, INSTAGRAM],
}

const html = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Psicología Pastoral · Formación, talleres y capacitaciones | Elias Pacione</title>
<meta name="description" content="Formación en psicología pastoral, talleres, encuentros y capacitaciones para líderes, pastores e iglesias. Con el Lic. Elias Pacione, en Quilmes y virtual.">
<link rel="canonical" href="${SITIO}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_AR">
<meta property="og:url" content="${SITIO}">
<meta property="og:title" content="Psicología Pastoral · Elias Pacione">
<meta property="og:description" content="Herramientas para cuidar a tu comunidad: formación, talleres y capacitaciones pastorales.">
<meta property="og:image" content="${SITIO}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#38204a">
<link rel="icon" href="/img/icono.png">
<link rel="apple-touch-icon" href="/img/icono.png">
<link rel="stylesheet" href="/estilos.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>

<header class="cabecera">
  <div class="ancho">
    <a class="logo" href="#top"><span class="marca"></span><span><b>Elias Pacione</b><i>Psicología Pastoral</i></span></a>
    <nav aria-label="Secciones">
      <a href="#servicios">Servicios</a><a href="#formacion">Formación</a><a href="#talleres">Talleres</a><a href="#iglesias">Iglesias</a><a href="#quien">Quién soy</a><a href="#preguntas">Preguntas</a>
    </nav>
    <a class="boton lleno chico" ${enlace(MENSAJE_GENERAL)}>${ICONO}${numero ? 'WhatsApp' : 'Consultar'}</a>
  </div>
</header>

<main id="contenido">
<div class="portada" id="top">
  <div class="ancho dos">
    <div>
      <p class="sobre">Formación para líderes y pastores</p>
      <h1>Psicología pastoral: herramientas para cuidar a tu comunidad</h1>
      <p class="bajada">Formación, talleres y acompañamiento para detectar a tiempo, contener y derivar con responsabilidad, con herramientas basadas en evidencia.</p>
      <div class="fila">
        ${boton(numero ? 'Anotarme por WhatsApp' : 'Quiero anotarme', 'Hola Elias, quiero anotarme en Psicología Pastoral.', 'oro')}
        <a class="boton claro" href="#servicios">Ver los servicios</a>
      </div>
    </div>
    <div class="arco"><img src="/img/portada.jpg" width="720" height="900" alt="Elias Pacione dando un seminario frente a un grupo" fetchpriority="high"></div>
  </div>
</div>

<section id="servicios" class="blanco">
  <div class="ancho">
    <p class="sobre">Servicios</p>
    <h2>Cómo podemos acompañarte</h2>
    <div class="grilla servicios">
      ${datos.servicios
        .map(
          (s) => `<article class="tarjeta dorada">
        <p class="sobre">${esc(s.para)}</p>
        <h3>${esc(s.titulo)}</h3>
        <p class="suave">${esc(s.texto)}</p>
        ${lista(s.puntos)}
        <div class="pie-tarjeta">
          ${boton(s.boton, s.mensaje, 'borde')}
          ${s.mas ? `<a class="mas" href="${s.mas.href}">${esc(s.mas.texto)} →</a>` : ''}
        </div>
      </article>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section id="formacion">
  <div class="ancho">
    <p class="sobre">La formación</p>
    <h2>${esc(formacion.titulo)}</h2>
    <p class="intro">${esc(formacion.intro)}</p>
    <ul class="fichas">${formacion.datos.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>

    <div class="dos parejo">
      <div>
        <h3>Al terminar vas a poder</h3>
        <div class="tildes">${lista(formacion.logros)}</div>
      </div>
      <div>
        <h3>Los 4 módulos virtuales</h3>
        ${formacion.modulos
          .map(
            (m, i) => `<details${i === 0 ? ' open' : ''}><summary><span>Módulo ${i + 1}</span>${esc(m.titulo)}</summary>${lista(m.temas)}</details>`,
          )
          .join('\n        ')}
      </div>
    </div>

    <h3 class="aparte">Los 4 encuentros presenciales</h3>
    <ol class="grilla cuatro">
      ${formacion.encuentros.map((e) => `<li class="tarjeta"><h4>${esc(e.titulo)}</h4><p class="suave">${esc(e.texto)}</p></li>`).join('\n      ')}
    </ol>

    <div class="final">
      <h3>Trabajo final integrador</h3>
      <p>${esc(formacion.trabajoFinal)}</p>
    </div>

    <blockquote><p>${esc(formacion.cita)}</p><footer>Del proyecto de formación · Lic. Elias Pacione</footer></blockquote>

    <div class="fila base">
      ${boton('Quiero anotarme', 'Hola Elias, quiero anotarme en la formación "Psicología Aplicada a la Tarea Pastoral".')}
      <span class="suave">${esc(datos.proximaCohorte)}</span>
    </div>
  </div>
</section>

<section id="talleres" class="tenido">
  <div class="ancho">
    <p class="sobre">Talleres y encuentros</p>
    <h2>Temas que podemos trabajar</h2>
    <div class="grilla tres">
      ${datos.temas.map((t) => `<article class="tarjeta"><h3>${esc(t.titulo)}</h3><p class="suave">${esc(t.texto)}</p></article>`).join('\n      ')}
    </div>
    <h3 class="aparte">Próximas fechas</h3>
    ${agenda}
  </div>
</section>

<section id="iglesias" class="trigo">
  <div class="ancho">
    <h2>Capacitación para tu iglesia</h2>
    <p class="intro">Armamos la propuesta según el equipo, los temas y los tiempos de tu comunidad.</p>
    <ol class="pasos">
      <li><b>Nos contás</b> cómo es tu equipo y qué situaciones les toca acompañar.</li>
      <li><b>Elegimos</b> juntos los temas y el formato.</li>
      <li><b>Acordamos</b> la fecha y el lugar.</li>
    </ol>
    ${boton('Pedir una propuesta', 'Hola Elias, quiero una propuesta de capacitación para mi iglesia.', 'oscuro')}
  </div>
</section>

<section id="quien" class="blanco">
  <div class="ancho quien">
    <img src="/img/elias.jpg" width="720" height="900" alt="Lic. Elias Pacione hablando en un seminario" loading="lazy">
    <div>
      <p class="sobre">Quién soy</p>
      <h2>Lic. Elias Pacione</h2>
      <p class="intro">Licenciado en Psicología, con trayectoria acompañando a jóvenes, adultos y parejas, en modalidad presencial y virtual. Trabaja el cruce entre salud mental y vida espiritual con personas, líderes e iglesias.</p>
      <p class="suave">Colegio de Psicólogos de la Provincia de Buenos Aires · Distrito XII (Quilmes)</p>
      <p class="enlaces"><a href="${PLATAFORMA}/quien-soy">Conocer más sobre Elias →</a><a href="${PLATAFORMA}/psicologia-y-fe">Psicología y Fe en eliaspacione.com →</a></p>
    </div>
  </div>
</section>

<section>
  <div class="ancho dos parejo">
    <img class="foto" src="/img/acompanando.jpg" width="720" height="900" alt="Elias conversando con un asistente durante un encuentro" loading="lazy">
    <div>
      <h2>Nuestro marco</h2>
      <div class="tildes">
        <ul>
          <li><b>Cada rol en su lugar.</b> El acompañamiento pastoral no reemplaza a la psicoterapia, ni al revés.</li>
          <li><b>Confidencialidad y ética profesional</b> en todas las actividades.</li>
          <li><b>Respaldo científico</b>, con respeto por los valores de fe.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="preguntas" class="blanco">
  <div class="ancho angosto">
    <h2>Preguntas frecuentes</h2>
    ${datos.preguntas.map((q) => `<details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join('\n    ')}
  </div>
</section>
</main>

<footer class="pie">
  <div class="ancho">
    <p><b>Elias Pacione</b> · <em>Psicología con sentido.</em></p>
    <p><a href="${PLATAFORMA}">eliaspacione.com</a> · <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></p>
    <p class="chico">Este contacto no atiende urgencias. Ante una emergencia llamá al 911; urgencias de salud mental: 0800-999-0091 (gratuita, 24 h). Esta página no pide ni guarda datos.</p>
  </div>
</footer>

<a class="flotante" ${enlace(MENSAJE_GENERAL)} aria-label="${numero ? 'Escribir por WhatsApp' : 'Consultar'}">${ICONO}</a>
</body>
</html>
`

const raiz = (ruta) => fileURLToPath(new URL(ruta, import.meta.url))
rmSync(raiz('./dist'), { recursive: true, force: true })
mkdirSync(raiz('./dist'), { recursive: true })
cpSync(raiz('./public'), raiz('./dist'), { recursive: true })
writeFileSync(raiz('./dist/index.html'), html)

console.log('dist/ generado')
if (!numero) console.warn('AVISO: sin número de WhatsApp (datos.mjs). Los botones llevan al formulario de eliaspacione.com.')
