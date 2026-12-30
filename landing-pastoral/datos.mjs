// Todo lo que se actualiza seguido vive acá. Después de cambiar algo: `npm run build`.

const datos = {
  // Número de WhatsApp con código de país, sin "+", espacios ni guiones.
  // Celular argentino: 549 + código de área + número (13 dígitos en total).
  // Mientras esté vacío, los botones llevan al formulario de contacto de eliaspacione.com.
  whatsapp: '5491161266005',

  // Próximas fechas. Con la lista vacía se muestra el aviso "todavía no hay fechas".
  // Ejemplo: { fecha: 'Sábado 6 de marzo', titulo: 'Escucha activa', tipo: 'Taller', lugar: 'Dignos, Quilmes' }
  agenda: [],

  // Se muestra junto a la formación.
  proximaCohorte: 'Próxima cohorte: fecha a confirmar',

  servicios: [
    {
      titulo: 'Formación en psicología pastoral',
      para: 'Líderes, pastores y referentes de comunidad',
      texto: 'Un programa de 8 semanas que combina clases virtuales y encuentros presenciales con práctica guiada.',
      puntos: ['4 módulos virtuales y 4 encuentros presenciales', 'Práctica con casos ficticios y juego de roles', 'Trabajo final aplicado a tu congregación'],
      boton: 'Quiero anotarme',
      mensaje: 'Hola Elias, quiero anotarme en la formación en Psicología Pastoral.',
      mas: { texto: 'Ver el programa completo', href: '#formacion' },
    },
    {
      titulo: 'Talleres, jornadas y encuentros',
      para: 'Grupos de la iglesia y de la comunidad',
      texto: 'Espacios grupales de educación emocional, prevención y cuidado de la salud mental desde una mirada integral.',
      puntos: ['Presenciales y en comunidad', 'Temas a elección', 'Un clima confidencial y respetuoso de la fe'],
      boton: 'Consultar fechas',
      mensaje: 'Hola Elias, quiero saber las próximas fechas de talleres y encuentros.',
      mas: { texto: 'Ver los temas', href: '#talleres' },
    },
    {
      titulo: 'Capacitaciones para iglesias y ministerios',
      para: 'Equipos pastorales y de liderazgo',
      texto: 'Una propuesta armada según tu equipo: escucha, límites, derivación y autocuidado.',
      puntos: ['Contenido a medida del equipo', 'Protocolo de escucha y red de derivación', 'Cuidado de quienes sirven'],
      boton: 'Pedir una propuesta',
      mensaje: 'Hola Elias, quiero una propuesta de capacitación para mi iglesia.',
      mas: { texto: 'Cómo la organizamos', href: '#iglesias' },
    },
    {
      titulo: 'Consultas pastorales',
      para: 'Pastores y referentes',
      texto: 'Asesoramiento para orientarte ante un caso complejo y cuidar a tu propio equipo.',
      puntos: ['Cómo acompañar y cuándo derivar', 'Contención técnica para líderes'],
      boton: 'Consultar',
      mensaje: 'Hola Elias, quiero hacer una consulta pastoral.',
    },
    {
      titulo: 'Supervisión a psicólogos cristianos',
      para: 'Profesionales de la psicología',
      texto: 'Supervisión clínica y ética para quienes acompañan a consultantes con una cosmovisión de fe o en comunidades cristianas.',
      puntos: ['Acompañamiento entre profesionales', 'Foco clínico y ético'],
      boton: 'Consultar por supervisión',
      mensaje: 'Hola Elias, soy profesional de la psicología y quiero consultar por supervisión.',
    },
  ],

  formacion: {
    titulo: 'Psicología Aplicada a la Tarea Pastoral',
    intro: 'Prepara a líderes y pastores para detectar a tiempo, contener en el primer momento y derivar con responsabilidad. Marca con claridad dónde termina el consejo pastoral y dónde empieza la psicoterapia.',
    datos: ['8 semanas', '4 módulos virtuales', '4 encuentros presenciales', 'Sábados de 8 a 12 · Dignos, Quilmes', 'TCC · TREC · ACT · comunicación'],
    logros: [
      'Escuchar sin apurarte a aconsejar',
      'Reconocer señales de riesgo y saber a quién derivar',
      'Distinguir hechos de interpretaciones y ayudar a revisar ideas rígidas',
      'Poner límites y hablar los conflictos con asertividad',
      'Cuidarte del desgaste del ministerio',
    ],
    modulos: [
      {
        titulo: 'Marco ético, crisis y escucha',
        temas: ['Límites entre el consejo pastoral y la psicoterapia', 'Primeros auxilios psicológicos (protocolo ABCDE)', 'Prevención del riesgo suicida: el plan de seguridad', 'Situaciones de violencia: el plan de seguridad', 'La escucha activa'],
      },
      {
        titulo: 'Modelo cognitivo: TCC y TREC',
        temas: ['La TREC en la consejería pastoral', 'Distorsiones cognitivas en el liderazgo', 'La técnica de la flecha descendente'],
      },
      {
        titulo: 'Aceptación y compromiso (ACT)',
        temas: ['La evitación experiencial', 'La defusión cognitiva', 'El trabajo con valores', 'Metáforas para acompañar'],
      },
      {
        titulo: 'Comunicación y autocuidado',
        temas: ['Comunicación asertiva en el liderazgo cristiano', 'Burnout y autocuidado del líder', 'El método socrático'],
      },
    ],
    encuentros: [
      { titulo: 'Laboratorio de escucha activa y triaje pastoral', texto: 'Juego de roles con casos ficticios de duelo, pérdida laboral y crisis de fe.' },
      { titulo: 'Debate de pensamientos', texto: 'Separar hechos de interpretaciones con el modelo ABC y preguntas socráticas.' },
      { titulo: 'Atención plena y defusión cognitiva', texto: 'Un ejercicio guiado para tomar distancia de los pensamientos de culpa.' },
      { titulo: 'Derivación responsable y redes', texto: 'Cómo conversar una derivación: validar, poner límites, derivar y seguir acompañando.' },
    ],
    trabajoFinal: 'Proyecto de Contención Psicológica Pastoral: en grupo, cada equipo diseña para su congregación un protocolo de escucha, un sistema de triaje, una red de derivación y un plan de autocuidado.',
    cita: 'Este programa no busca reemplazar la fe por la psicología, sino utilizar la ciencia psicológica como una herramienta complementaria que permite un ejercicio del ministerio más integral, ético y saludable.',
  },

  temas: [
    { titulo: 'Primeros auxilios psicológicos', texto: 'Qué hacer en los primeros momentos de una crisis y cuándo derivar.' },
    { titulo: 'Escucha activa', texto: 'Preguntar, reflejar y resumir antes de aconsejar.' },
    { titulo: 'Derivación responsable', texto: 'Señales de alerta, límites del rol y armado de una red de apoyo.' },
    { titulo: 'Burnout y autocuidado del líder', texto: 'Señales de desgaste, límites saludables y cómo delegar.' },
    { titulo: 'Comunicación asertiva', texto: 'Hablar los conflictos del ministerio con claridad y respeto.' },
    { titulo: 'Culpa y exigencia', texto: 'Herramientas para no quedar atrapado en el "debo" y el "tengo que".' },
  ],

  preguntas: [
    { p: '¿La formación me habilita como terapeuta?', r: 'No. Prepara para acompañar, contener y reconocer cuándo corresponde derivar a un profesional.' },
    { p: '¿Para quién es?', r: 'Para pastores, líderes y referentes que acompañan personas en su comunidad. La supervisión es para profesionales de la psicología.' },
    { p: '¿Es virtual o presencial?', r: 'La formación combina 4 módulos virtuales con 4 encuentros presenciales en Quilmes.' },
    { p: '¿Cómo me anoto? ¿Se paga online?', r: 'Nos escribís y coordinamos. Nada se compra online: se acuerda después de una consulta.' },
    { p: '¿Pueden dar la capacitación en mi iglesia?', r: 'Escribinos contando cómo es tu comunidad y lo vemos juntos.' },
    { p: '¿Atienden urgencias?', r: 'No. Ante una emergencia llamá al 911. Para urgencias de salud mental, la línea nacional 0800-999-0091 es gratuita y atiende las 24 horas.' },
  ],
}

export default datos
