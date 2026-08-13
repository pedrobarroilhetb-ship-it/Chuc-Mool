/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   contenido.js  ·  TODO EL TEXTO ACADÉMICO DE LA EXPOSICIÓN VIVE AQUÍ.
   ---------------------------------------------------------------------
   Si quieren cambiar un dato, un análisis o una cita, edítenlo en este
   archivo. No hace falta tocar el resto del código.

   CONVENCIÓN IMPORTANTE PARA LA PAUTA:
     tipo: "hecho"          -> ocurre literalmente en el cuento
     tipo: "dato"           -> dato verificable externo (autor, historia, arqueología)
     tipo: "interpretacion" -> lectura propia del grupo (se marca en pantalla)

   CITAS TEXTUALES:
     Este proyecto se construyó SIN el archivo del cuento a la vista, así
     que NO hay ninguna cita textual inventada. Los fragmentos para leer
     en voz alta están como espacios en blanco marcados con
     pendiente: true. Peguen ahí el texto exacto de su edición
     (o úsen el botón "Pegar fragmento" dentro de la presentación).
   ===================================================================== */

const CONTENIDO = {

  /* ------------------------------------------------------------------
     1. LA SELECCIÓN — PAÍS Y CONTEXTO
     ------------------------------------------------------------------ */
  seleccion: {
    pais: "MÉXICO",
    grupo: "GRUPO A — LITERATURA HISPANOAMERICANA DEL SIGLO XX",
    lema: "El pasado nunca se fue del estadio.",
    fichaTecnica: [
      { rotulo: "Selección",      valor: "México" },
      { rotulo: "Confederación",  valor: "Literatura hispanoamericana" },
      { rotulo: "Director técnico", valor: "Carlos Fuentes (1928–2012)" },
      { rotulo: "Figura",         valor: "«Chac Mool» (1954)" },
      { rotulo: "Debut del cuento", valor: "Libro Los días enmascarados" },
      { rotulo: "Estilo de juego", valor: "Realismo que se quiebra hacia lo fantástico" }
    ],
    contexto: [
      {
        tipo: "dato",
        titulo: "México a mediados del siglo XX",
        texto: "México sale de la Revolución (1910–1920) y entra en décadas de modernización, crecimiento urbano y un Estado fuerte que gobierna casi sin oposición. La capital se llena de oficinas, empleados públicos y clase media."
      },
      {
        tipo: "dato",
        titulo: "Una identidad en discusión",
        texto: "En esos años el país discute qué significa ser mexicano: el Estado exalta el pasado indígena en museos, murales y monumentos, mientras la vida diaria avanza hacia lo moderno, lo urbano y lo estadounidense."
      },
      {
        tipo: "dato",
        titulo: "El pasado convertido en objeto",
        texto: "El arte prehispánico pasa a ser patrimonio nacional, pero también mercancía: piezas y réplicas se venden en mercados como La Lagunilla y decoran casas particulares."
      },
      {
        tipo: "interpretacion",
        titulo: "Por qué esto importa para el cuento",
        texto: "«Chac Mool» se escribe justo en esa tensión: un país que colecciona su pasado sin creer en él. El cuento pone esa contradicción dentro de una casa."
      }
    ]
  },

  /* ------------------------------------------------------------------
     2. EL DT — CARLOS FUENTES
     ------------------------------------------------------------------ */
  dt: {
    nombre: "CARLOS FUENTES",
    cargo: "DIRECTOR TÉCNICO",
    dorsal: "28",
    stats: [
      { rotulo: "Nacionalidad", valor: "Mexicano" },
      { rotulo: "Nace", valor: "1928, Ciudad de Panamá" },
      { rotulo: "Muere", valor: "2012, Ciudad de México" },
      { rotulo: "Generación", valor: "Boom latinoamericano" },
      { rotulo: "Registro", valor: "Novela · cuento · ensayo" },
      { rotulo: "Debut", valor: "Los días enmascarados (1954)" }
    ],
    bio: [
      {
        tipo: "dato",
        texto: "Hijo de un diplomático mexicano, creció entre varios países y después fue él mismo diplomático y embajador. Su literatura nace de esa doble mirada: adentro y afuera de México."
      },
      {
        tipo: "dato",
        texto: "Es una de las figuras centrales del boom latinoamericano, junto a García Márquez, Vargas Llosa y Cortázar."
      },
      {
        tipo: "dato",
        texto: "Recibió, entre otros, el Premio Rómulo Gallegos (1977), el Premio Cervantes (1987) y el Premio Príncipe de Asturias de las Letras (1994)."
      }
    ],
    obras: [
      { titulo: "Los días enmascarados", anio: "1954", nota: "Cuentos. Aquí aparece «Chac Mool»." },
      { titulo: "La región más transparente", anio: "1958", nota: "Novela sobre la Ciudad de México." },
      { titulo: "Aura", anio: "1962", nota: "Novela corta fantástica." },
      { titulo: "La muerte de Artemio Cruz", anio: "1962", nota: "La Revolución vista desde su fracaso." },
      { titulo: "Terra Nostra", anio: "1975", nota: "Gran novela histórica." },
      { titulo: "Gringo viejo", anio: "1985", nota: "México y Estados Unidos frente a frente." }
    ],
    rasgos: [
      { tipo: "dato", texto: "Obsesión con la historia de México: el pasado no es decorado, es un personaje activo." },
      { tipo: "dato", texto: "Mezcla lo cotidiano con lo fantástico sin avisar al lector." },
      { tipo: "dato", texto: "Trabaja con narradores múltiples, diarios, cartas y saltos de voz." },
      { tipo: "dato", texto: "Critica a la clase media y a la burocracia surgidas después de la Revolución." }
    ]
  },

  /* ------------------------------------------------------------------
     3. LA FIGURA — EL CUENTO
     ------------------------------------------------------------------ */
  figura: {
    titulo: "CHAC MOOL",
    subtitulo: "Cuento · publicado en Los días enmascarados (1954)",
    sintesis: {
      tipo: "hecho",
      texto: "Filiberto, un empleado de oficina aficionado al arte indígena, compra una réplica de tamaño natural de un Chac Mool y la instala en el sótano de su casa. Una cañería rota inunda el sótano y, según su diario, la estatua empieza a ablandarse, cobra vida y va tomando el control de la casa. Filiberto pierde su trabajo, huye a Acapulco y muere ahogado. Un compañero de oficina traslada el cuerpo de vuelta a la casa y ahí ocurre el final del cuento."
    },
    datoArqueologico: {
      tipo: "dato",
      titulo: "¿Qué es un chac mool en la realidad?",
      texto: "Es un tipo de escultura prehispánica: una figura masculina reclinada, con la cabeza girada y un recipiente sobre el vientre, donde se depositaban ofrendas. Aparece en sitios toltecas y mayas como Tula y Chichén Itzá, y se la asocia al culto del agua y la lluvia. El nombre «Chac Mool» no es antiguo: se lo puso en el siglo XIX el explorador Augustus Le Plongeon."
    },
    porQueImporta: {
      tipo: "interpretacion",
      texto: "Fuentes toma una pieza de museo y la mete a una casa de clase media. Todo el cuento sale de ahí: qué pasa cuando el pasado deja de ser adorno."
    }
  },

  /* ------------------------------------------------------------------
     4. LA ALINEACIÓN — PERSONAJES
     ------------------------------------------------------------------ */
  personajes: [
    {
      id: "filiberto",
      nombre: "FILIBERTO",
      dorsal: "10",
      posicion: "Protagonista",
      rol: "Empleado de oficina y coleccionista de arte indígena. Compra el Chac Mool y escribe el diario donde se cuenta todo lo extraño. Muere ahogado en Acapulco.",
      descripcionJuego: "Empleado de oficina y coleccionista. Su diario es la fuente de casi todo el relato."
    },
    {
      id: "chacmool",
      nombre: "CHAC MOOL",
      dorsal: "9",
      posicion: "Antagonista / figura",
      rol: "Réplica de piedra de la figura prehispánica asociada a la lluvia. Según el diario, se ablanda con el agua, cobra vida y va desplazando a Filiberto dentro de su propia casa.",
      descripcionJuego: "Estatua comprada como adorno que, según el diario, cobra vida y toma el control de la casa."
    },
    {
      id: "narrador",
      nombre: "EL COMPAÑERO",
      dorsal: "1",
      posicion: "Narrador que enmarca",
      rol: "Compañero de oficina de Filiberto. Recibe la noticia de su muerte, recupera el cuerpo y el cuaderno, lo lee durante el viaje de regreso y cierra el cuento con lo que ve al llegar a la casa.",
      descripcionJuego: "Recupera el cuerpo y el cuaderno de Filiberto, lo lee y cierra el relato."
    },
    {
      id: "pepe",
      nombre: "PEPE",
      dorsal: "8",
      posicion: "Personaje secundario",
      rol: "Amigo de Filiberto que aparece dentro del diario. Con él se discuten ideas sobre religión, sacrificio y mentalidad mexicana, tema que después se vuelve clave en el cuento.",
      descripcionJuego: "Amigo de Filiberto; con él se discuten ideas sobre religión y mentalidad mexicana."
    }
  ],

  /* ------------------------------------------------------------------
     5. COMIENZA EL PARTIDO — CONFLICTO, NARRADOR, AMBIENTE
     ------------------------------------------------------------------ */
  partido: {
    conflicto: {
      tipo: "hecho",
      titulo: "CONFLICTO CENTRAL",
      texto: "Un hombre compra el pasado como objeto de decoración y el objeto se niega a comportarse como objeto. La casa se convierte en una disputa de poder: quién manda, quién sirve, quién ocupa el sótano."
    },
    narrador: {
      tipo: "hecho",
      titulo: "TIPO DE NARRADOR",
      texto: "Hay dos voces. Un narrador protagonista externo al hecho fantástico —el compañero de oficina— que abre y cierra el cuento en primera persona. Dentro de él va el diario de Filiberto, también en primera persona. Todo lo sobrenatural se cuenta desde el diario.",
      extra: {
        tipo: "interpretacion",
        texto: "Esa estructura es una defensa: lo increíble siempre llega filtrado por un cuaderno escrito por un hombre que estaba perdiendo el control."
      }
    },
    ambiente: {
      tipo: "hecho",
      titulo: "AMBIENTE",
      texto: "Ciudad de México a mediados del siglo XX: oficina, tranvía, vida de clase media. El espacio decisivo es la casa y, dentro de ella, el sótano inundado. Al final aparece Acapulco, el mar y la Semana Santa.",
      extra: {
        tipo: "interpretacion",
        texto: "El ambiente baja: de la oficina a la casa, de la casa al sótano. Mientras más baja el escenario, más manda Chac Mool."
      }
    }
  },

  /* ------------------------------------------------------------------
     6. ANÁLISIS LITERARIO (el corazón de la pauta)
     ------------------------------------------------------------------ */
  analisis: {

    tema: {
      minuto: 12,
      rotulo: "MINUTO 12 — PRIMER ATAQUE",
      titulo: "TEMA PRINCIPAL",
      enunciado: "El regreso del pasado prehispánico a un México moderno que creía haberlo dejado en la vitrina.",
      puntos: [
        { tipo: "hecho", texto: "Filiberto colecciona piezas indígenas por gusto estético, no por creencia." },
        { tipo: "hecho", texto: "La figura del dios entra a la casa como mercancía: comprada, transportada, instalada." },
        { tipo: "hecho", texto: "Cuando el agua llega al sótano, esa mercancía empieza a comportarse como dios." },
        { tipo: "interpretacion", texto: "El tema no es «una estatua embrujada»: es qué pasa cuando una cultura trata su origen como decoración." }
      ]
    },

    problematica: {
      minuto: 58,
      rotulo: "MINUTO 58 — CONTRAATAQUE",
      titulo: "PROBLEMÁTICA",
      enunciado: "Apropiarse del pasado sin comprenderlo: coleccionar un dios y pretender seguir siendo el dueño de la casa.",
      puntos: [
        { tipo: "hecho", texto: "Filiberto elige la pieza como objeto de valor y prestigio, y la guarda abajo, fuera de la vista." },
        { tipo: "hecho", texto: "A medida que Chac Mool se impone, Filiberto pierde su rutina, su trabajo y finalmente su casa." },
        { tipo: "hecho", texto: "Los papeles se invierten: el dueño empieza a servir a lo que compró." },
        { tipo: "interpretacion", texto: "La problemática es cultural, no doméstica: el cuento pregunta si un país puede exhibir su pasado en museos y al mismo tiempo negarse a convivir con él." }
      ]
    },

    simbolo: {
      minuto: 63,
      rotulo: "MINUTO 63 — EL PASADO ENTRA A LA CANCHA",
      titulo: "SÍMBOLO CENTRAL: EL AGUA",
      enunciado: "El agua es el hilo que conecta todo el cuento: entra como falla doméstica, despierta a la piedra y termina matando a Filiberto.",
      recorrido: [
        { etiqueta: "1. La filtración", tipo: "hecho", texto: "Una cañería rota inunda el sótano donde está la estatua." },
        { etiqueta: "2. El despertar",  tipo: "hecho", texto: "Con la humedad, la piedra se ablanda y la figura empieza a moverse." },
        { etiqueta: "3. La exigencia",  tipo: "hecho", texto: "Chac Mool necesita agua y la casa se organiza alrededor de esa necesidad." },
        { etiqueta: "4. El mar",        tipo: "hecho", texto: "Filiberto muere ahogado en Acapulco, en el elemento del dios de la lluvia." }
      ],
      lectura: {
        tipo: "interpretacion",
        texto: "El agua es la vía de entrada de lo sagrado a lo cotidiano. Y es exacta como símbolo porque entra por donde nadie la vigila: no por un ritual, sino por una cañería mal mantenida. El pasado no vuelve con truenos, vuelve por una falla de la casa."
      },
      recursoNarrativo: {
        tipo: "interpretacion",
        titulo: "RECURSO NARRATIVO: EL DIARIO",
        texto: "Además del símbolo, el cuento usa un recurso clave: el diario dentro del relato. Permite que la transformación se cuente día a día, con la letra cada vez más descompuesta, y deja siempre abierta la duda de si Filiberto enloqueció."
      }
    },

    interpretacion: {
      minuto: 78,
      rotulo: "MINUTO 78 — JUGADA CLAVE",
      titulo: "NUESTRA INTERPRETACIÓN",
      tesis: "Chac Mool no se vuelve humano: se vuelve Filiberto. Lo que el cuento narra no es la resurrección de un dios, sino su degradación al contacto con la vida moderna.",
      desarrollo: [
        {
          tipo: "interpretacion",
          titulo: "1. La idea",
          texto: "El terror del cuento no está en que la piedra despierte. Está en lo que la piedra se convierte cuando despierta: no en un dios temible, sino en un señor decadente que vive de rutinas prestadas."
        },
        {
          tipo: "hecho",
          titulo: "2. Dónde se ve en el cuento",
          texto: "Chac Mool se apropia de la bata de casa de Filiberto, de sus lociones, de sus horarios y de su espacio. Su piel se ve envejecida y su aspecto se vuelve grotesco: el dios adopta las costumbres del hombre que lo compró."
        },
        {
          tipo: "hecho",
          titulo: "3. El intercambio final",
          texto: "En la última escena, quien abre la puerta de la casa es una figura de aspecto indígena vestida con bata, que da la orden de bajar el cuerpo de Filiberto al sótano. El sótano era el lugar de la estatua."
        },
        {
          tipo: "interpretacion",
          titulo: "4. Por eso decimos",
          texto: "El cuento termina con un cambio de lugares perfecto: el objeto pasó a ser dueño y el dueño pasó a ser objeto guardado. La modernidad no derrota al pasado ni el pasado a la modernidad: se contaminan mutuamente y los dos salen peor."
        }
      ],
      contraste: {
        tipo: "interpretacion",
        texto: "Por eso no nos convence leerlo solo como locura de Filiberto: si todo fuera delirio del diario, la escena final —narrada por el compañero, que nunca leyó nada raro con sus propios ojos hasta ese momento— no tendría por qué existir."
      }
    }
  },

  /* ------------------------------------------------------------------
     7. LA JUGADA CLAVE — FRAGMENTOS PARA LEER EN VOZ ALTA
     ------------------------------------------------------------------
     ¡ATENCIÓN! No hay citas inventadas. Peguen el texto exacto de su
     edición en "texto" y cambien pendiente a false.
     También pueden pegarlo desde la presentación con el botón
     "PEGAR FRAGMENTO" (se guarda en este navegador).
     ------------------------------------------------------------------ */
  fragmentos: [
    {
      id: "final",
      pendiente: true,
      texto: "[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]",
      ubicacion: "Últimas líneas del cuento: el compañero llega con el cuerpo y le abre la puerta la figura en bata de casa.",
      duracion: "≈ 30 segundos de lectura",
      porQue: "Porque en esas líneas el cuento cambia de dueño. Hasta ahí todo lo sobrenatural venía del diario de Filiberto; aquí lo ve el narrador que había mantenido la lectura racional. Es el momento exacto en que el intercambio de lugares se vuelve un hecho del relato."
    },
    {
      id: "agua",
      pendiente: true,
      texto: "[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]",
      ubicacion: "Entrada del diario donde Filiberto anota la cañería rota / la humedad del sótano y los primeros cambios de la estatua.",
      duracion: "≈ 20 segundos de lectura",
      porQue: "Fragmento de reserva: sirve para mostrar el símbolo del agua funcionando en el texto mismo."
    }
  ],

  /* ------------------------------------------------------------------
     8. FINAL DEL PARTIDO — RECOMENDACIÓN
     ------------------------------------------------------------------ */
  cierre: {
    veredicto: "SÍ, LO RECOMENDAMOS",
    argumentos: [
      {
        tipo: "interpretacion",
        titulo: "Porque se puede ver el mecanismo funcionando",
        texto: "En pocas páginas uno alcanza a ver cómo un relato realista se quiebra hacia lo fantástico sin trucos: basta una cañería rota y un diario."
      },
      {
        tipo: "interpretacion",
        titulo: "Porque discute una identidad, no un fantasma",
        texto: "Detrás del susto hay una pregunta seria sobre qué hace un país con su pasado indígena cuando lo convierte en adorno."
      },
      {
        tipo: "interpretacion",
        titulo: "Porque la ambigüedad no se resuelve",
        texto: "El cuento nunca dice si Filiberto enloqueció. Esa duda es lo que lo mantiene vivo después de leerlo, y es justo lo que lo hace discutible en clase."
      },
      {
        tipo: "interpretacion",
        titulo: "Advertencia honesta",
        texto: "Si alguien busca una explicación final y ordenada, va a quedar incómodo. El cuento se cierra sin explicar, y esa incomodidad es deliberada."
      }
    ],
    frase: "El pasado no volvió: nunca se había ido del sótano."
  },

  /* ------------------------------------------------------------------
     9. CONFERENCIA DE PRENSA
     ------------------------------------------------------------------ */
  conferencia: {
    pregunta: "Si al final Chac Mool termina convertido en un hombre decadente y Filiberto termina convertido en un cuerpo que se guarda en el sótano, ¿quién fue realmente derrotado en este cuento?",
    apoyos: [
      "¿Es Chac Mool el monstruo, o lo es la casa que lo obligó a volverse humano?",
      "¿Se puede coleccionar el propio pasado sin terminar ocupando su lugar?",
      "¿El cuento da miedo por lo sobrenatural o por lo que muestra de Filiberto?"
    ],
    nota: "Dejar hablar al curso. No cerrar la pregunta: el cuento tampoco la cierra."
  },

  /* ------------------------------------------------------------------
     10. MINIJUEGOS
     ------------------------------------------------------------------ */
  minijuegos: {

    // MINIJUEGO 2 — ENTRETIEMPO
    entretiempo: {
      titulo: "¿QUÉ ESTÁ PASANDO EN EL PARTIDO?",
      pregunta: "Se rompe una cañería y el sótano se inunda. ¿Qué está ocurriendo realmente en el relato?",
      opciones: [
        {
          texto: "Un accidente doméstico que explica de forma racional la humedad de la estatua.",
          correcta: false,
          feedback: "Es una lectura posible, pero se queda corta: el cuento insiste demasiado en el agua como para que sea solo un desperfecto."
        },
        {
          texto: "El elemento del dios entra a la casa: el agua es la vía por la que despierta el pasado.",
          correcta: false,
          feedback: "Va en la dirección correcta, pero deja fuera la mitad del mecanismo: el cuento nunca elimina la explicación racional."
        },
        {
          texto: "Las dos cosas a la vez, y esa ambigüedad es justamente el mecanismo del cuento.",
          correcta: true,
          feedback: "Exacto. Lo fantástico aquí funciona porque las dos lecturas siguen en pie: una cañería rota y un dios que despierta ocupan el mismo hecho."
        }
      ],
      explicacion: "Fuentes construye lo fantástico sin obligar a elegir. Cada suceso extraño tiene una explicación cotidiana disponible —humedad, cansancio, alcohol, locura— y una explicación sobrenatural. El relato no descarta ninguna."
    },

    // MINIJUEGO 3 — VAR LITERARIO
    var: {
      titulo: "VAR LITERARIO",
      escena: "Chac Mool aparece usando la bata de casa de Filiberto y sus lociones. Su piel se ve envejecida y su aspecto, cada vez más deteriorado.",
      pregunta: "¿Qué representa principalmente esta escena?",
      opciones: [
        {
          texto: "Que la estatua está enferma y va a morir pronto.",
          correcta: false,
          feedback: "El deterioro no apunta a una enfermedad: apunta a un contagio de costumbres."
        },
        {
          texto: "Que lo sagrado se degrada al entrar en la vida moderna: el dios se contamina de lo humano.",
          correcta: true,
          feedback: "Sí. El dios no impone su mundo: adopta el del hombre que lo compró, y al hacerlo deja de ser dios."
        },
        {
          texto: "Que Filiberto disfrazó la estatua para convencerse de que estaba viva.",
          correcta: false,
          feedback: "El diario no lo presenta así; y esa lectura anularía el final, donde el narrador ve la figura por sí mismo."
        }
      ],
      resolucion: "REVISIÓN CONFIRMADA — LA JUGADA ES VÁLIDA",
      explicacion: "La bata y la loción no son detalles cómicos: son la prueba de que el intercambio ya ocurrió. Chac Mool no conquista la casa desde afuera, la conquista volviéndose su habitante."
    },

    // MINIJUEGO 4 — PREDICCIÓN DEL CURSO
    prediccion: {
      titulo: "¿USTEDES QUÉ CREEN?",
      pregunta: "Antes de revelar nuestra lectura: ¿qué es «Chac Mool» en el fondo?",
      opciones: [
        { clave: "A", texto: "Un cuento de terror: un dios sobrenatural invade la casa de un hombre común." },
        { clave: "B", texto: "Un caso clínico: Filiberto enloquece y su diario registra el delirio." },
        { clave: "C", texto: "Un intercambio de lugares: el dios se humaniza mientras el hombre se vuelve cosa." }
      ],
      nota: "Voten a mano alzada. Marquen la más votada y sigan."
    }
  },

  /* ------------------------------------------------------------------
     11. NOTAS DEL MODO PRESENTADOR (tecla P)
     ------------------------------------------------------------------ */
  notas: {
    portada:      "Saludar, presentar el formato: exponemos «Chac Mool» como si fuera un partido de Mundial. Avisar que el curso va a participar 4 veces.",
    previa:       "Explicar el México de mediados del siglo XX: modernización, burocracia, el pasado indígena convertido en patrimonio y también en mercancía.",
    dt:           "Presentar a Fuentes: diplomático, boom latinoamericano, obsesión con la historia de México. Mencionar que «Chac Mool» es de su primer libro (1954).",
    figura:       "Dar la síntesis del cuento sin spoilear el final. Explicar qué es un chac mool arqueológico (figura reclinada, ofrendas, culto al agua).",
    alineacion:   "Presentar a los 4 personajes. Después lanzar el minijuego: pedir al curso que ayude a emparejar. No demorar más de 2 minutos.",
    inicio:       "Conflicto central, tipo de narrador (doble: compañero + diario) y ambiente. El punto fuerte es el narrador: todo lo raro viene del diario.",
    tema:         "Tema principal. Insistir: no es «estatua embrujada», es el pasado tratado como decoración.",
    entretiempo:  "Minijuego 2. Dejar que voten, mostrar la respuesta igual y explicar la ambigüedad (las dos lecturas conviven).",
    problematica: "Problemática: apropiarse del pasado sin comprenderlo. Marcar la inversión de roles amo/objeto.",
    varLiterario: "Símbolo del agua + minijuego VAR. Aquí explicamos el recorrido del agua: cañería → sótano → exigencia → mar.",
    prediccion:   "Votación a mano alzada. Marcar la opción más votada con el mouse o los números 1/2/3.",
    interpretacion: "Nuestra interpretación argumentada. Ir por los 4 pasos: idea, dónde se ve, intercambio final, conclusión.",
    jugadaClave:  "LECTURA EN VOZ ALTA. Leer el fragmento pausado. Después explicar en una frase por qué lo elegimos.",
    cierre:       "Recomendación argumentada: mecanismo fantástico, identidad, ambigüedad. Incluir la advertencia honesta.",
    conferencia:  "Pregunta al curso en pantalla completa. Dar tiempo real de discusión. No responderla nosotros primero.",
    final:        "Cierre. Agradecer y dejar la frase final en pantalla."
  }
};
