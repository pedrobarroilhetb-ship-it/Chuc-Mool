/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   contenido.js  ·  TODO EL TEXTO DE LA EXPOSICIÓN VIVE AQUÍ.
   ---------------------------------------------------------------------
   REGLA DE ORO DE ESTE ARCHIVO: en pantalla va POCO TEXTO.
   Cada bloque tiene dos partes:

       breve   → lo que se ve siempre. Máximo una línea. Se lee de lejos.
       detalle → lo que aparece SOLO si hacen clic en la tarjeta.

   Ustedes explican hablando; la pantalla solo apoya. El detalle está
   para respaldar frente al profesor, no para leerlo en voz alta.

   ETIQUETAS (aparecen chiquitas en el detalle):
       tipo: "hecho"          -> ocurre literalmente en el cuento
       tipo: "dato"           -> dato verificable externo
       tipo: "interpretacion" -> lectura propia del grupo

   CITAS TEXTUALES: no hay ninguna inventada. Los fragmentos para leer en
   voz alta están vacíos y marcados con pendiente: true.
   ===================================================================== */

const CONTENIDO = {

  /* ==================================================================
     1. LA SELECCIÓN — MÉXICO Y SU CONTEXTO
     ================================================================== */
  seleccion: {
    pais: "MÉXICO",
    lema: "El pasado nunca se fue del estadio.",
    ficha: [
      { rotulo: "Selección", valor: "México" },
      { rotulo: "DT", valor: "Carlos Fuentes" },
      { rotulo: "Figura", valor: "«Chac Mool», 1954" },
      { rotulo: "Estilo", valor: "Realismo que se quiebra" }
    ],
    contexto: [
      {
        tipo: "dato",
        clave: "1950",
        breve: "Un país que se moderniza a toda velocidad",
        detalle: "Después de la Revolución, México crece, se urbaniza y se llena de oficinas y clase media. Ese es el mundo de Filiberto."
      },
      {
        tipo: "dato",
        clave: "IDENTIDAD",
        breve: "Discute qué significa ser mexicano",
        detalle: "El Estado exalta el pasado indígena en museos y murales, mientras la vida diaria avanza hacia lo moderno y lo urbano."
      },
      {
        tipo: "dato",
        clave: "MERCADO",
        breve: "El pasado también se vende",
        detalle: "El arte prehispánico es patrimonio nacional y a la vez mercancía: piezas y réplicas se venden en mercados y decoran casas."
      },
      {
        tipo: "interpretacion",
        clave: "POR ESO",
        breve: "Un país que colecciona su propio origen",
        detalle: "«Chac Mool» nace de esa contradicción y la mete dentro de una casa: ¿qué pasa cuando el pasado deja de ser adorno?"
      }
    ]
  },

  /* ==================================================================
     2. EL DT — CARLOS FUENTES
     ================================================================== */
  dt: {
    nombre: "CARLOS FUENTES",
    cargo: "DIRECTOR TÉCNICO",
    dorsal: "28",
    stats: [
      { rotulo: "Nacionalidad", valor: "Mexicano" },
      { rotulo: "Nace", valor: "1928" },
      { rotulo: "Muere", valor: "2012" },
      { rotulo: "Generación", valor: "Boom latinoamericano" }
    ],
    claves: [
      {
        tipo: "dato",
        clave: "ORIGEN",
        breve: "Hijo de diplomático: creció mirando México desde afuera",
        detalle: "Vivió en varios países y después fue diplomático y embajador. Su literatura nace de esa doble mirada."
      },
      {
        tipo: "dato",
        clave: "LUGAR",
        breve: "Figura central del boom latinoamericano",
        detalle: "Junto a García Márquez, Vargas Llosa y Cortázar. Premio Rómulo Gallegos 1977, Cervantes 1987, Príncipe de Asturias 1994."
      },
      {
        tipo: "dato",
        clave: "SU JUEGO",
        breve: "Mete lo fantástico en lo cotidiano, sin avisar",
        detalle: "Trabaja con la historia de México como personaje activo, narradores múltiples y diarios, y critica a la clase media surgida tras la Revolución."
      }
    ],
    obras: [
      { anio: "1954", titulo: "Los días enmascarados", nota: "Aquí está «Chac Mool»" },
      { anio: "1958", titulo: "La región más transparente" },
      { anio: "1962", titulo: "Aura" },
      { anio: "1962", titulo: "La muerte de Artemio Cruz" },
      { anio: "1975", titulo: "Terra Nostra" },
      { anio: "1985", titulo: "Gringo viejo" }
    ]
  },

  /* ==================================================================
     3. LA FIGURA — EL CUENTO
     ================================================================== */
  figura: {
    titulo: "CHAC MOOL",
    subtitulo: "Cuento · Los días enmascarados · 1954",
    tarjetas: [
      {
        tipo: "hecho",
        clave: "LA COMPRA",
        breve: "Filiberto compra una réplica y la baja al sótano",
        detalle: "Es un empleado de oficina aficionado al arte indígena. La figura, de tamaño natural, queda instalada en el sótano de su casa."
      },
      {
        tipo: "hecho",
        clave: "EL AGUA",
        breve: "Una cañería rota inunda el sótano",
        detalle: "Con la humedad, según su diario, la piedra se ablanda y la figura empieza a moverse."
      },
      {
        tipo: "hecho",
        clave: "LA CAÍDA",
        breve: "Chac Mool toma la casa; Filiberto muere ahogado",
        detalle: "Pierde su empleo, huye a Acapulco y muere en el mar. Un compañero de oficina lleva el cuerpo de vuelta a la casa."
      },
      {
        tipo: "dato",
        clave: "¿QUÉ ES?",
        breve: "Un chac mool real es una escultura de ofrendas",
        detalle: "Figura reclinada con un recipiente sobre el vientre, ligada al culto del agua. Está en Tula y Chichén Itzá. El nombre se lo puso un explorador del siglo XIX, no es prehispánico."
      }
    ]
  },

  /* ==================================================================
     4. LA ALINEACIÓN — PERSONAJES (minijuego de formación)
     ================================================================== */
  personajes: [
    {
      id: "compañero", nombre: "EL COMPAÑERO", dorsal: "1",
      puesto: "ARQUERO", posicion: { x: 9, y: 50 },
      funcion: "Cierra el relato",
      detalle: "Compañero de oficina de Filiberto. Recupera el cuerpo y el cuaderno, lo lee en el viaje de vuelta y narra el final."
    },
    {
      id: "pepe", nombre: "PEPE", dorsal: "8",
      puesto: "MEDIOCAMPO", posicion: { x: 37, y: 26 },
      funcion: "Discute la mexicanidad",
      detalle: "Amigo que aparece dentro del diario. Con él se discuten ideas sobre religión, sacrificio y mentalidad mexicana."
    },
    {
      id: "filiberto", nombre: "FILIBERTO", dorsal: "10",
      puesto: "ENGANCHE", posicion: { x: 52, y: 72 },
      funcion: "Compra y escribe el diario",
      detalle: "Protagonista. Empleado de oficina y coleccionista. Su diario es la fuente de casi todo lo que sabemos."
    },
    {
      id: "chacmool", nombre: "CHAC MOOL", dorsal: "9",
      puesto: "DELANTERO", posicion: { x: 80, y: 44 },
      funcion: "Despierta y toma la casa",
      detalle: "Réplica del dios de la lluvia. Según el diario cobra vida y va desplazando a Filiberto dentro de su propia casa."
    }
  ],

  /* ==================================================================
     5. CONFLICTO Y AMBIENTE (el narrador se juega en un minijuego)
     ================================================================== */
  partido: {
    conflicto: {
      tipo: "hecho",
      clave: "CONFLICTO",
      breve: "Compró el pasado como adorno. El adorno no obedece.",
      detalle: "La casa se vuelve una disputa de poder: quién manda, quién sirve y quién termina ocupando el sótano."
    },
    ambiente: {
      tipo: "hecho",
      clave: "AMBIENTE",
      breve: "Oficina → casa → sótano → mar",
      detalle: "Ciudad de México a mediados del siglo XX. Mientras más baja el escenario, más manda Chac Mool. Al final, Acapulco y el mar."
    }
  },

  /* ==================================================================
     6. ANÁLISIS LITERARIO
     ================================================================== */
  analisis: {

    tema: {
      minuto: 12,
      rotulo: "MINUTO 12 — PRIMER ATAQUE",
      titulo: "TEMA PRINCIPAL",
      frase: "El pasado prehispánico vuelve a un México que lo creía guardado en la vitrina.",
      puntos: [
        { tipo: "hecho", clave: "1", breve: "Colecciona sin creer", detalle: "Filiberto compra piezas indígenas por gusto estético, no por fe ni por respeto religioso." },
        { tipo: "hecho", clave: "2", breve: "El dios entra como mercancía", detalle: "Comprado, transportado e instalado en un sótano: el mismo trato que se le daría a un mueble." },
        { tipo: "interpretacion", clave: "3", breve: "No es una estatua embrujada", detalle: "El tema es qué pasa cuando una cultura trata su propio origen como decoración." }
      ]
    },

    problematica: {
      minuto: 58,
      rotulo: "MINUTO 58 — CONTRAATAQUE",
      titulo: "PROBLEMÁTICA",
      frase: "Apropiarse del pasado sin comprenderlo.",
      puntos: [
        { tipo: "hecho", clave: "1", breve: "Lo guarda abajo, fuera de la vista", detalle: "La pieza vale como objeto de prestigio, pero vive en el sótano: presente y escondida a la vez." },
        { tipo: "hecho", clave: "2", breve: "El dueño empieza a servir", detalle: "A medida que Chac Mool se impone, Filiberto pierde su rutina, su trabajo y su casa." },
        { tipo: "interpretacion", clave: "3", breve: "La pregunta es cultural, no doméstica", detalle: "¿Puede un país exhibir su pasado en museos y al mismo tiempo negarse a convivir con él?" }
      ]
    },

    simbolo: {
      minuto: 63,
      rotulo: "MINUTO 63 — EL PASADO ENTRA A LA CANCHA",
      titulo: "EL AGUA",
      frase: "El pasado no vuelve con truenos: vuelve por una cañería mal mantenida.",
      recurso: {
        tipo: "interpretacion",
        clave: "RECURSO",
        breve: "Y todo se cuenta en un diario",
        detalle: "El diario permite ver la transformación día a día, con la letra cada vez más descompuesta, y deja siempre abierta la duda de si Filiberto enloqueció."
      }
    },

    interpretacion: {
      minuto: 78,
      rotulo: "MINUTO 78 — JUGADA CLAVE",
      titulo: "ANÁLISIS DEL DT",
      tesis: "Chac Mool no se vuelve humano: se vuelve Filiberto.",
      remate: {
        tipo: "interpretacion",
        breve: "Al final los lugares se intercambian.",
        detalle: "El objeto pasó a ser dueño y el dueño pasó a ser objeto guardado. No gana el pasado ni la modernidad: se contaminan y los dos salen peor."
      },
      contraste: {
        tipo: "interpretacion",
        clave: "¿Y SI FUE LOCURA?",
        breve: "Por qué no leemos todo como delirio",
        detalle: "Si todo fuera delirio del diario, la escena final —narrada por el compañero, que hasta ahí mantenía la lectura racional— no tendría por qué existir."
      }
    }
  },

  /* ==================================================================
     7. FRAGMENTOS PARA LEER EN VOZ ALTA
     ------------------------------------------------------------------
     Peguen aquí el texto exacto de su edición y cambien pendiente a false.
     También se puede pegar desde la presentación (botón PEGAR FRAGMENTO).
     ================================================================== */
  fragmentos: [
    {
      id: "final",
      pendiente: true,
      texto: "[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]",
      ubicacion: "Últimas líneas: el compañero llega con el cuerpo y le abre la puerta la figura en bata de casa.",
      duracion: "≈ 30 segundos",
      porQue: "Porque ahí el cuento cambia de dueño: lo sobrenatural sale del diario y lo ve el narrador que mantenía la lectura racional."
    },
    {
      id: "agua",
      pendiente: true,
      texto: "[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]",
      ubicacion: "Entrada del diario sobre la cañería rota y la humedad del sótano.",
      duracion: "≈ 20 segundos",
      porQue: "Fragmento de reserva: muestra el símbolo del agua funcionando en el texto mismo."
    }
  ],

  /* ==================================================================
     8. CIERRE
     ================================================================== */
  cierre: {
    veredicto: "SÍ, LO RECOMENDAMOS",
    argumentos: [
      { tipo: "interpretacion", clave: "01", breve: "Se ve el mecanismo funcionando", detalle: "En pocas páginas uno alcanza a ver cómo un relato realista se quiebra hacia lo fantástico sin trucos: basta una cañería rota y un diario." },
      { tipo: "interpretacion", clave: "02", breve: "Discute una identidad, no un fantasma", detalle: "Detrás del susto hay una pregunta seria sobre qué hace un país con su pasado indígena cuando lo convierte en adorno." },
      { tipo: "interpretacion", clave: "03", breve: "La ambigüedad no se resuelve", detalle: "El cuento nunca dice si Filiberto enloqueció, y esa duda es lo que lo mantiene vivo después de leerlo." },
      { tipo: "interpretacion", clave: "PERO", breve: "Advertencia honesta", detalle: "Si alguien busca una explicación final y ordenada, va a quedar incómodo. El cuento se cierra sin explicar, y eso es deliberado." }
    ],
    frase: "El pasado no volvió: nunca se había ido del sótano."
  },

  /* ==================================================================
     9. CONFERENCIA DE PRENSA
     ================================================================== */
  conferencia: {
    pregunta: "Chac Mool termina convertido en un hombre decadente y Filiberto en un cuerpo que se guarda en el sótano. ¿Quién fue derrotado en este cuento?",
    apoyos: [
      "¿Es Chac Mool el monstruo, o lo es la casa que lo obligó a volverse humano?",
      "¿Se puede coleccionar el propio pasado sin terminar ocupando su lugar?",
      "¿El cuento da miedo por lo sobrenatural o por lo que muestra de Filiberto?"
    ]
  },

  /* ==================================================================
     10. LOS 8 MOMENTOS INTERACTIVOS
     ================================================================== */
  minijuegos: {

    /* --- 2 · ¿QUIÉN LO CUENTA? (tipo de narrador) ------------------ */
    narrador: {
      titulo: "¿QUIÉN LO CUENTA?",
      instruccion: "Manden cada hecho a la voz que lo narra.",
      voces: [
        { id: "diario", nombre: "EL DIARIO DE FILIBERTO", icono: "📓" },
        { id: "companero", nombre: "EL COMPAÑERO", icono: "🎙️" }
      ],
      hechos: [
        { texto: "La estatua se ablanda con la humedad", voz: "diario" },
        { texto: "El cuerpo de Filiberto vuelve en autobús", voz: "companero" },
        { texto: "Chac Mool exige agua todas las noches", voz: "diario" },
        { texto: "Alguien abre la puerta de la casa al final", voz: "companero" }
      ],
      cierre: "Todo lo sobrenatural viene del diario. El compañero solo ve el final: por eso el cuento nunca se cierra del todo."
    },

    /* --- 3 · ENTRETIEMPO ------------------------------------------- */
    entretiempo: {
      pregunta: "Se rompe una cañería y el sótano se inunda. ¿Qué está pasando realmente?",
      opciones: [
        { texto: "Un accidente doméstico y nada más", correcta: false, feedback: "Se queda corto: el cuento insiste demasiado en el agua." },
        { texto: "El dios despierta por su elemento", correcta: false, feedback: "Va bien encaminado, pero deja fuera la explicación racional, que el cuento nunca elimina." },
        { texto: "Las dos cosas a la vez", correcta: true, feedback: "Exacto: las dos lecturas siguen en pie sobre el mismo hecho." }
      ],
      explicacion: "Lo fantástico funciona porque no obliga a elegir: cada suceso extraño tiene explicación cotidiana y sobrenatural al mismo tiempo."
    },

    /* --- 4 · EL AGUA SUBE (ordenar el símbolo) --------------------- */
    agua: {
      titulo: "EL AGUA SUBE",
      instruccion: "Ordenen el recorrido del agua. Cada acierto la hace subir.",
      pasos: [
        { orden: 1, etiqueta: "La filtración", texto: "Una cañería rota inunda el sótano" },
        { orden: 2, etiqueta: "El despertar", texto: "La piedra se ablanda y la figura se mueve" },
        { orden: 3, etiqueta: "La exigencia", texto: "La casa se organiza para darle agua" },
        { orden: 4, etiqueta: "El mar", texto: "Filiberto muere ahogado en Acapulco" }
      ],
      cierre: "Entra por una falla doméstica y termina matándolo en el mar: el agua es la vía del dios."
    },

    /* --- 5 · VAR LITERARIO ----------------------------------------- */
    var: {
      escena: "Chac Mool usa la bata de casa de Filiberto y sus lociones. Su piel se ve envejecida.",
      pregunta: "¿Qué representa esta escena?",
      opciones: [
        { texto: "Que la estatua está enferma", correcta: false, feedback: "El deterioro no es enfermedad: es contagio de costumbres." },
        { texto: "Que lo sagrado se degrada al entrar en la vida moderna", correcta: true, feedback: "Sí: el dios adopta el mundo del hombre que lo compró y deja de ser dios." },
        { texto: "Que Filiberto la disfrazó", correcta: false, feedback: "Eso anularía el final, donde el narrador ve la figura por sí mismo." }
      ],
      resolucion: "REVISIÓN CONFIRMADA"
    },

    /* --- 6 · PREDICCIÓN DEL CURSO ---------------------------------- */
    prediccion: {
      pregunta: "¿Qué es «Chac Mool» en el fondo?",
      opciones: [
        { clave: "A", texto: "Terror: un dios invade una casa" },
        { clave: "B", texto: "Locura: Filiberto delira y lo escribe" },
        { clave: "C", texto: "Intercambio: el dios se humaniza y el hombre se vuelve cosa" }
      ],
      nota: "Voten a mano alzada. Marquen la más votada y sigan."
    },

    /* --- 7 · ARMAR LA JUGADA (interpretación propia) --------------- */
    jugada: {
      titulo: "ARMEN LA JUGADA DEL GOL",
      instruccion: "Toquen las tres pruebas en orden para armar nuestro argumento.",
      pases: [
        {
          orden: 1, etiqueta: "LA BATA", tipo: "hecho",
          breve: "Chac Mool usa la ropa y las lociones de Filiberto",
          detalle: "No impone su mundo: adopta el del hombre que lo compró. Ahí empieza a dejar de ser dios."
        },
        {
          orden: 2, etiqueta: "EL DESGASTE", tipo: "hecho",
          breve: "Filiberto pierde rutina, empleo y casa",
          detalle: "Mientras el dios se acomoda arriba, el dueño se va quedando sin lugar propio."
        },
        {
          orden: 3, etiqueta: "EL SÓTANO", tipo: "hecho",
          breve: "Al final, el cuerpo de Filiberto baja al sótano",
          detalle: "El sótano era el lugar de la estatua. Quien da la orden es la figura vestida con bata."
        }
      ],
      gol: "El objeto pasó a ser dueño; el dueño pasó a ser objeto guardado."
    },

    /* --- 8 · TANDA DE PENALES (repaso final) ----------------------- */
    penales: {
      titulo: "TANDA DE PENALES",
      instruccion: "Cinco preguntas al curso. Cada acierto es un gol.",
      tiros: [
        {
          pregunta: "¿Quién narra el final del cuento?",
          opciones: ["El compañero de oficina", "Filiberto desde el diario"],
          correcta: 0,
          nota: "El diario ya terminó: el final lo ve el compañero."
        },
        {
          pregunta: "¿Por dónde entra el agua a la casa?",
          opciones: ["Por una tormenta", "Por una cañería rota"],
          correcta: 1,
          nota: "Una falla doméstica, no un prodigio."
        },
        {
          pregunta: "¿Qué le pasa a Chac Mool mientras manda?",
          opciones: ["Se vuelve más temible", "Se va humanizando y deteriorando"],
          correcta: 1,
          nota: "Bata, lociones, piel envejecida."
        },
        {
          pregunta: "¿Dónde muere Filiberto?",
          opciones: ["Ahogado en Acapulco", "En el sótano de su casa"],
          correcta: 0,
          nota: "En el mar: el elemento del dios de la lluvia."
        },
        {
          pregunta: "¿Qué hace que el cuento sea fantástico?",
          opciones: ["Que la duda nunca se resuelve", "Que aparece un monstruo"],
          correcta: 0,
          nota: "Las dos lecturas conviven hasta el final."
        }
      ]
    }
  },

  /* ==================================================================
     11. NOTAS DEL MODO PRESENTADOR (tecla P)
     Aquí va lo largo: es lo que ustedes dicen hablando.
     ================================================================== */
  notas: {
    portada: "Presentar el formato: exponemos «Chac Mool» como un partido de Mundial. El curso participa 8 veces. Avisar que van a votar y responder.",
    previa: "México de mediados del siglo XX: modernización, burocracia, y un pasado indígena que el Estado exalta en museos mientras se vende como mercancía en los mercados. Tocar las tarjetas para mostrar el detalle.",
    dt: "Fuentes: 1928–2012, diplomático, boom latinoamericano, Cervantes 1987. «Chac Mool» está en su primer libro, Los días enmascarados (1954). Su obsesión: la historia de México como personaje activo.",
    figura: "Recorrer las cuatro tarjetas: la compra, el agua, la caída, y qué es un chac mool real (figura reclinada con recipiente para ofrendas, Tula y Chichén Itzá; el nombre lo puso Le Plongeon en el siglo XIX).",
    alineacion: "Arrastrar cada personaje a su puesto. Aprovechar para presentar a los cuatro. El arquero es el compañero de oficina: cierra el relato, y eso importa después.",
    narrador: "Minijuego del narrador. Conclusión que hay que decir en voz alta: todo lo sobrenatural viene del diario de Filiberto; el compañero solo ve el final. Por eso el cuento nunca se cierra.",
    tema: "Tema principal. Insistir: no es «una estatua embrujada», es qué pasa cuando una cultura trata su origen como decoración.",
    entretiempo: "Dejar votar, mostrar la respuesta igual y explicar la ambigüedad: las dos lecturas conviven sobre el mismo hecho.",
    problematica: "Problemática: apropiarse del pasado sin comprenderlo. Marcar la inversión de roles: el dueño termina sirviendo a lo que compró.",
    simbolo: "Ordenar el recorrido del agua. La frase clave: el pasado no vuelve con truenos, vuelve por una cañería mal mantenida. Mencionar también el diario como recurso narrativo.",
    varLiterario: "VAR: la bata y las lociones no son un chiste, son la prueba de que el intercambio ya ocurrió.",
    prediccion: "Votación a mano alzada entre las tres lecturas. Marcar la más votada. No adelantar la nuestra.",
    interpretacion: "Armar la jugada tocando las tres pruebas en orden. Después decir la tesis con nuestras palabras: Chac Mool no se vuelve humano, se vuelve Filiberto.",
    jugadaClave: "LECTURA EN VOZ ALTA. Leer pausado. Después explicar en una frase por qué elegimos este fragmento.",
    cierre: "Recomendación: se ve el mecanismo fantástico, discute una identidad, y la ambigüedad no se resuelve. Incluir la advertencia honesta.",
    penales: "Tanda de penales: cinco preguntas rápidas al curso. Es repaso, no evaluación. Que respondan a viva voz y marcamos.",
    conferencia: "Pregunta al curso en pantalla completa. Dar tiempo real de discusión y no responderla nosotros primero.",
    final: "Cierre. Agradecer y dejar la frase final en pantalla."
  }
};
