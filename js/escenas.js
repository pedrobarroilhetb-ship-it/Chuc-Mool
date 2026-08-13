/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   escenas.js · las 16 etapas de la exposición
   Cada escena: { id, fase, minuto, intensidad, titulo, html(), init() }
   ===================================================================== */

const Escenas = (() => {

  /* ---------- helpers de marcado ------------------------------------ */
  const ET = {
    hecho: '<span class="etiqueta etiqueta-hecho">HECHO DEL CUENTO</span>',
    dato: '<span class="etiqueta etiqueta-dato">DATO VERIFICABLE</span>',
    interpretacion: '<span class="etiqueta etiqueta-interpretacion">INTERPRETACIÓN NUESTRA</span>'
  };
  const et = t => ET[t] || "";

  const rotulo = (txt, clase = "") => `<p class="rotulo ${clase}">${txt}</p>`;

  const bandera = `<span class="bandera" aria-hidden="true"><i></i><i></i><i></i></span>`;

  /* ---------- cancha táctica (SVG) ----------------------------------- */
  function cancha(jugada, titulo = "") {
    const puntos = jugada.map(p => p.join(",")).join(" ");
    const fin = jugada[jugada.length - 1];
    return `
    <figure class="cancha" role="img" aria-label="Esquema táctico: ${titulo}">
      <svg viewBox="0 0 700 440" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="gCesped" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f5a2e"/><stop offset="100%" stop-color="#08341b"/>
          </linearGradient>
          <marker id="flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#d9b25a"/>
          </marker>
        </defs>
        <rect width="700" height="440" fill="url(#gCesped)"/>
        ${Array.from({ length: 10 }, (_, i) =>
          `<rect x="${i * 70}" y="0" width="70" height="440" fill="#ffffff" opacity="${i % 2 ? 0.03 : 0}"/>`).join("")}
        <g stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none">
          <rect x="24" y="24" width="652" height="392" rx="2"/>
          <line x1="350" y1="24" x2="350" y2="416"/>
          <circle cx="350" cy="220" r="62"/>
          <rect x="24" y="120" width="86" height="200"/>
          <rect x="590" y="120" width="86" height="200"/>
          <rect x="24" y="170" width="34" height="100"/>
          <rect x="642" y="170" width="34" height="100"/>
        </g>
        <circle cx="350" cy="220" r="4" fill="rgba(255,255,255,.6)"/>
        <polyline class="jugada-linea" points="${puntos}" fill="none"
                  stroke="#d9b25a" stroke-width="4" stroke-linecap="round"
                  stroke-linejoin="round" marker-end="url(#flecha)" opacity=".95"/>
        ${jugada.slice(0, -1).map((p, i) => `
          <circle class="jugada-punto" cx="${p[0]}" cy="${p[1]}" r="9"
                  fill="#062012" stroke="#d9b25a" stroke-width="3"
                  style="animation-delay:${0.35 + i * 0.3}s"/>`).join("")}
        <circle class="balon" cx="${fin[0]}" cy="${fin[1]}" r="11" fill="#f1f5f0" stroke="#050906" stroke-width="2"/>
        <path class="balon" d="M${fin[0] - 5} ${fin[1] - 2} l5 -4 l5 4 l-2 6 h-6 z" fill="#050906" opacity=".8"/>
      </svg>
    </figure>`;
  }

  /* =================================================================
     1 · PORTADA
     ================================================================= */
  const portada = {
    id: "portada", fase: "PREVIA", minuto: 0, intensidad: 0,
    titulo: "Portada — Chac Mool, Mundial Literario",
    html: () => `
      <div class="portada">
        <p class="portada-supra">COPA DEL MUNDO DE LA LITERATURA · OCTAVOS DE FINAL</p>
        <h1 class="portada-titulo">CHAC MOOL</h1>
        <p class="portada-sub">MUNDIAL LITERARIO</p>
        <p class="portada-pais">${bandera} MÉXICO · CARLOS FUENTES</p>
        <button class="btn-entrar" id="btnEntrar">ENTRAR AL ESTADIO</button>
        <p class="portada-pie">← → o ESPACIO para avanzar · P notas del presentador · M sonido · F pantalla completa</p>
      </div>`,
    init(cont, api) {
      const b = cont.querySelector("#btnEntrar");
      if (b) b.addEventListener("click", () => { Sonido.reproducir("silbato"); api.siguiente(); });
    }
  };

  /* =================================================================
     2 · PREVIA — LA SELECCIÓN Y SU CONTEXTO
     ================================================================= */
  const previa = {
    id: "previa", fase: "LA SELECCIÓN", minuto: 0, intensidad: .04,
    titulo: "Previa — México y su contexto",
    html: () => {
      const s = CONTENIDO.seleccion;
      return `
      ${rotulo("PREVIA DEL PARTIDO · PRESENTACIÓN DE LA SELECCIÓN")}
      <h2 class="titular">SELECCIÓN <span class="acento">${s.pais}</span></h2>
      <p class="bajada">${s.grupo} — <strong>${s.lema}</strong></p>
      <div class="linea-oro"></div>
      <div class="grid grid-lateral">
        <div class="panel">
          <p class="panel-titulo">FICHA OFICIAL</p>
          <div class="stats">
            ${s.fichaTecnica.map(f => `<div class="stat"><b>${f.rotulo}</b><span>${f.valor}</span></div>`).join("")}
          </div>
        </div>
        <div class="grid grid-2">
          ${s.contexto.map(c => `
            <div class="panel">
              ${et(c.tipo)}
              <p class="panel-titulo">${c.titulo}</p>
              <p>${c.texto}</p>
            </div>`).join("")}
        </div>
      </div>`;
    }
  };

  /* =================================================================
     3 · EL DT — CARLOS FUENTES
     ================================================================= */
  const dt = {
    id: "dt", fase: "EL DIRECTOR TÉCNICO", minuto: 0, intensidad: .08,
    titulo: "El DT — Carlos Fuentes",
    html: () => {
      const d = CONTENIDO.dt;
      return `
      ${rotulo("CUERPO TÉCNICO · EL HOMBRE DETRÁS DE LA JUGADA", "rotulo-oro")}
      <div class="ficha" style="margin-bottom:clamp(10px,1.4vh,18px)">
        <div class="ficha-lateral">
          <span class="ficha-dorsal">${d.dorsal}</span>
          <span class="ficha-cargo">${d.cargo}</span>
          ${bandera}
        </div>
        <div class="ficha-cuerpo">
          <h2 class="ficha-nombre">${d.nombre}</h2>
          <div class="stats">
            ${d.stats.map(s => `<div class="stat"><b>${s.rotulo}</b><span>${s.valor}</span></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="grid grid-lateral">
        <div class="panel">
          ${et("dato")}
          <p class="panel-titulo">TRAYECTORIA</p>
          ${d.bio.map(b => `<p>${b.texto}</p>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="panel">
            <p class="panel-titulo">PALMARÉS LITERARIO</p>
            <div class="palmares">
              ${d.obras.map(o => `
                <div class="palmares-fila ${o.anio === "1954" ? "destacada" : ""}">
                  <span class="palmares-anio">${o.anio}</span>
                  <span class="palmares-titulo">${o.titulo}<i>${o.nota}</i></span>
                </div>`).join("")}
            </div>
          </div>
          <div class="panel">
            <p class="panel-titulo">ESTILO DE JUEGO · RASGOS DE SU LITERATURA</p>
            <ul class="puntos">
              ${d.rasgos.map(r => `<li><span class="marca">▸</span><span>${r.texto}</span></li>`).join("")}
            </ul>
          </div>
        </div>
      </div>`;
    }
  };

  /* =================================================================
     4 · LA FIGURA DEL EQUIPO — EL CUENTO
     ================================================================= */
  const figura = {
    id: "figura", fase: "LA FIGURA", minuto: 0, intensidad: .12,
    titulo: "La figura — el cuento «Chac Mool»",
    alEntrar: api => api.gol("contexto", "COMPRENDER EL CONTEXTO"),
    html: () => {
      const f = CONTENIDO.figura;
      return `
      ${rotulo("LA FIGURA DEL EQUIPO · NÚMERO 9")}
      <h2 class="titular">${f.titulo}</h2>
      <p class="bajada">${f.subtitulo}</p>
      <div class="linea-oro"></div>
      <div class="grid grid-lateral">
        <div class="panel">
          ${et(f.sintesis.tipo)}
          <p class="panel-titulo">SÍNTESIS DEL RELATO</p>
          <p>${f.sintesis.texto}</p>
        </div>
        <div class="grid grid-2">
          <div class="panel">
            ${et(f.datoArqueologico.tipo)}
            <p class="panel-titulo">${f.datoArqueologico.titulo}</p>
            <p>${f.datoArqueologico.texto}</p>
          </div>
          <div class="panel">
            ${et(f.porQueImporta.tipo)}
            <p class="panel-titulo">POR QUÉ ESTE CUENTO JUEGA DE 9</p>
            <p>${f.porQueImporta.texto}</p>
          </div>
        </div>
      </div>`;
    }
  };

  /* =================================================================
     5 · ALINEACIÓN — PERSONAJES + MINIJUEGO 1
     ================================================================= */
  const alineacion = {
    id: "alineacion", fase: "ALINEACIÓN", minuto: 0, intensidad: .16,
    titulo: "Alineación — personajes (minijuego 1)",
    html: () => `
      ${rotulo("FORMACIÓN CONFIRMADA · PERSONAJES PRINCIPALES", "rotulo-verde")}
      <h2 class="titular-medio">LA ALINEACIÓN DE <span class="acento">CHAC MOOL</span></h2>
      <div class="grid grid-4" style="margin:clamp(8px,1.4vh,16px) 0">
        ${CONTENIDO.personajes.map(p => `
          <article class="carta ${p.id === "chacmool" ? "chacmool" : ""}">
            <span class="carta-dorsal">${p.dorsal}</span>
            <p class="carta-posicion">${p.posicion}</p>
            <h3 class="carta-nombre">${p.nombre}</h3>
            <p class="carta-rol">${p.rol}</p>
          </article>`).join("")}
      </div>
      <div class="panel">
        <p class="panel-titulo">⚽ MINIJUEGO 1 — ARMA LA ALINEACIÓN</p>
        <p style="margin-bottom:12px">Elijan un personaje y después su función dentro del relato.</p>
        ${Minijuegos.alineacion.html()}
      </div>`,
    init: (cont, api) => Minijuegos.alineacion.init(cont, api),
    resolver: cont => Minijuegos.alineacion.resolver(cont)
  };

  /* =================================================================
     6 · PITIDO INICIAL — CONFLICTO, NARRADOR, AMBIENTE
     ================================================================= */
  const inicio = {
    id: "inicio", fase: "PITIDO INICIAL", minuto: 1, intensidad: .2,
    titulo: "Pitido inicial — conflicto, narrador y ambiente",
    html: () => {
      const p = CONTENIDO.partido;
      return `
      ${rotulo("MINUTO 1 — RUEDA EL BALÓN", "rotulo-verde")}
      <h2 class="titular-medio">COMIENZA EL PARTIDO</h2>
      <div class="linea-oro"></div>
      <div class="grid grid-3">
        <div class="panel">
          ${et(p.conflicto.tipo)}
          <p class="panel-titulo">${p.conflicto.titulo}</p>
          <p>${p.conflicto.texto}</p>
        </div>
        <div class="panel">
          ${et(p.narrador.tipo)}
          <p class="panel-titulo">${p.narrador.titulo}</p>
          <p>${p.narrador.texto}</p>
          <p style="margin-top:10px">${et(p.narrador.extra.tipo)}<br>${p.narrador.extra.texto}</p>
        </div>
        <div class="panel">
          ${et(p.ambiente.tipo)}
          <p class="panel-titulo">${p.ambiente.titulo}</p>
          <p>${p.ambiente.texto}</p>
          <p style="margin-top:10px">${et(p.ambiente.extra.tipo)}<br>${p.ambiente.extra.texto}</p>
        </div>
      </div>`;
    }
  };

  /* =================================================================
     7 · MINUTO 12 — TEMA PRINCIPAL
     ================================================================= */
  const tema = {
    id: "tema", fase: "PRIMER TIEMPO", minuto: 12, intensidad: .28,
    titulo: "Minuto 12 — tema principal",
    html: () => {
      const t = CONTENIDO.analisis.tema;
      return `
      ${rotulo(t.rotulo)}
      <h2 class="titular-medio">${t.titulo}</h2>
      <div class="cancha-wrap" style="margin-top:clamp(8px,1.4vh,16px)">
        ${cancha([[90, 300], [230, 230], [400, 140], [610, 200]], "primer ataque")}
        <div>
          <div class="panel" style="margin-bottom:10px">
            <p class="panel-titulo">EL TEMA, EN UNA FRASE</p>
            <p style="font-size:clamp(15px,1.5vw,21px);color:var(--blanco)">${t.enunciado}</p>
          </div>
          <ul class="puntos">
            ${t.puntos.map(p => `<li><span class="marca">${p.tipo === "interpretacion" ? "🔎" : "▸"}</span><span>${et(p.tipo)}<br>${p.texto}</span></li>`).join("")}
          </ul>
        </div>
      </div>`;
    }
  };

  /* =================================================================
     8 · MINUTO 45 — ENTRETIEMPO (MINIJUEGO 2)
     ================================================================= */
  const entretiempo = {
    id: "entretiempo", fase: "ENTRETIEMPO", minuto: 45, intensidad: .38,
    titulo: "Minuto 45 — entretiempo (minijuego 2)",
    html: () => `
      ${rotulo("MINUTO 45 — ENTRETIEMPO · PREGUNTA AL PÚBLICO", "rotulo-oro")}
      <h2 class="titular-medio">${CONTENIDO.minijuegos.entretiempo.titulo}</h2>
      <div class="linea-oro"></div>
      ${Minijuegos.entretiempo.html()}`,
    init: (cont, api) => Minijuegos.entretiempo.init(cont, api)
  };

  /* =================================================================
     9 · MINUTO 58 — PROBLEMÁTICA
     ================================================================= */
  const problematica = {
    id: "problematica", fase: "SEGUNDO TIEMPO", minuto: 58, intensidad: .5,
    titulo: "Minuto 58 — problemática",
    // Red de seguridad: si el curso falló el minijuego del entretiempo,
    // el gol del conflicto se anota igual al avanzar.
    alEntrar: api => api.gol("conflicto", "COMPRENDER EL CONFLICTO"),
    html: () => {
      const p = CONTENIDO.analisis.problematica;
      return `
      ${rotulo(p.rotulo)}
      <h2 class="titular-medio">${p.titulo}</h2>
      <div class="cancha-wrap" style="margin-top:clamp(8px,1.4vh,16px)">
        <div>
          <div class="panel" style="margin-bottom:10px">
            <p class="panel-titulo">LA PROBLEMÁTICA, EN UNA FRASE</p>
            <p style="font-size:clamp(15px,1.5vw,21px);color:var(--blanco)">${p.enunciado}</p>
          </div>
          <ul class="puntos">
            ${p.puntos.map(x => `<li><span class="marca">${x.tipo === "interpretacion" ? "🔎" : "▸"}</span><span>${et(x.tipo)}<br>${x.texto}</span></li>`).join("")}
          </ul>
        </div>
        ${cancha([[620, 150], [430, 210], [250, 170], [70, 230]], "contraataque")}
      </div>`;
    }
  };

  /* =================================================================
     10 · MINUTO 63 — VAR LITERARIO: EL SÍMBOLO (MINIJUEGO 3)
     ================================================================= */
  const varLiterario = {
    id: "varLiterario", fase: "VAR LITERARIO", minuto: 63, intensidad: .62,
    titulo: "Minuto 63 — símbolo del agua (minijuego 3)",
    html: () => {
      const s = CONTENIDO.analisis.simbolo;
      return `
      ${rotulo(s.rotulo, "rotulo-piedra")}
      <h2 class="titular-medio">${s.titulo}</h2>
      <p class="bajada">${s.enunciado}</p>
      <div class="linea-oro"></div>
      <div class="grid grid-var">
        <div class="recorrido">
          ${s.recorrido.map(r => `
            <div class="recorrido-item">
              <span class="recorrido-etiqueta">${r.etiqueta}</span>
              <p>${r.texto}</p>
            </div>`).join("")}
        </div>
        <div class="grid" style="align-content:start">
          <div class="panel">
            ${et(s.lectura.tipo)}
            <p class="panel-titulo">CÓMO LO LEEMOS</p>
            <p>${s.lectura.texto}</p>
          </div>
          <div class="panel">
            ${et(s.recursoNarrativo.tipo)}
            <p class="panel-titulo">${s.recursoNarrativo.titulo}</p>
            <p>${s.recursoNarrativo.texto}</p>
          </div>
        </div>
        <div>
          <p class="panel-titulo" style="margin-bottom:8px">📺 MINIJUEGO 3 — VAR LITERARIO</p>
          ${Minijuegos.varLiterario.html()}
        </div>
      </div>`;
    },
    init: (cont, api) => Minijuegos.varLiterario.init(cont, api)
  };

  /* =================================================================
     11 · MINUTO 74 — PREDICCIÓN DEL CURSO (MINIJUEGO 4)
     ================================================================= */
  const prediccion = {
    id: "prediccion", fase: "PREDICCIÓN", minuto: 74, intensidad: .68,
    titulo: "Minuto 74 — predicción del curso (minijuego 4)",
    // Red de seguridad para el gol del símbolo.
    alEntrar: api => api.gol("simbolo", "INTERPRETAR EL SÍMBOLO"),
    html: () => `
      ${rotulo("MINUTO 74 — CONSULTA A LA TRIBUNA", "rotulo-oro")}
      <h2 class="titular-medio">${CONTENIDO.minijuegos.prediccion.titulo}</h2>
      <div class="linea-oro"></div>
      ${Minijuegos.prediccion.html()}`,
    init: (cont, api) => Minijuegos.prediccion.init(cont, api)
  };

  /* =================================================================
     12 · MINUTO 78 — NUESTRA INTERPRETACIÓN
     ================================================================= */
  const interpretacion = {
    id: "interpretacion", fase: "JUGADA CLAVE", minuto: 78, intensidad: .78,
    titulo: "Minuto 78 — interpretación propia (análisis del DT)",
    alEntrar: api => api.gol("interpretacion", "INTERPRETACIÓN PROPIA"),
    html: () => {
      const i = CONTENIDO.analisis.interpretacion;
      return `
      ${rotulo(i.rotulo, "rotulo-piedra")}
      <h2 class="titular-medio">ANÁLISIS DEL DT</h2>
      <div class="panel" style="margin:clamp(8px,1.2vh,14px) 0">
        ${et("interpretacion")}
        <p class="panel-titulo">NUESTRA TESIS</p>
        <p style="font-size:clamp(16px,1.75vw,25px);color:var(--blanco);line-height:1.35">${i.tesis}</p>
      </div>
      <div class="grid grid-4">
        ${i.desarrollo.map(d => `
          <div class="panel">
            ${et(d.tipo)}
            <p class="panel-titulo">${d.titulo}</p>
            <p>${d.texto}</p>
          </div>`).join("")}
      </div>
      <div class="panel" style="margin-top:10px">
        ${et(i.contraste.tipo)}
        <p class="panel-titulo">POR QUÉ DESCARTAMOS LA LECTURA FÁCIL</p>
        <p>${i.contraste.texto}</p>
      </div>`;
    }
  };

  /* =================================================================
     13 · JUGADA CLAVE — LECTURA EN VOZ ALTA
     ================================================================= */
  const jugadaClave = {
    id: "jugadaClave", fase: "LECTURA EN VOZ ALTA", minuto: 85, intensidad: .74,
    titulo: "Jugada clave — lectura del fragmento",
    html: () => {
      const f = CONTENIDO.fragmentos[0];
      const guardado = Fragmentos.leer(f.id);
      const texto = guardado || f.texto;
      const pendiente = !guardado && f.pendiente;
      return `
      ${rotulo("⚽ LA JUGADA CLAVE · REPETICIÓN DEL PARTIDO", "rotulo-oro")}
      <div class="lectura">
        <h2 class="titular-chico" style="margin-bottom:14px">LECTURA EN VOZ ALTA</h2>
        <div class="lectura-caja">
          <p class="lectura-texto ${pendiente ? "pendiente" : ""}" id="textoFragmento">${pendiente ? "«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»" : `«${texto}»`}</p>
        </div>
        <p class="lectura-meta">${f.ubicacion} · ${f.duracion}</p>
        <div class="lectura-acciones">
          <button class="btn-sec" id="btnPorQue">¿POR QUÉ ELEGIMOS ESTE FRAGMENTO?</button>
          <button class="btn-sec" id="btnPegar">✎ PEGAR FRAGMENTO</button>
        </div>
        <div id="zonaFragmento"></div>
        <div id="zonaPorQue"></div>
      </div>`;
    },
    init(cont) {
      const f = CONTENIDO.fragmentos[0];
      const zonaPorQue = cont.querySelector("#zonaPorQue");
      const zonaFragmento = cont.querySelector("#zonaFragmento");

      cont.querySelector("#btnPorQue").addEventListener("click", () => {
        zonaPorQue.innerHTML = `
          <div class="resultado ok" style="text-align:left;margin-top:16px">
            <p class="resultado-titulo">POR QUÉ ESTE FRAGMENTO</p>
            <p>${f.porQue}</p>
          </div>`;
        Sonido.reproducir("varOk");
      });

      cont.querySelector("#btnPegar").addEventListener("click", () => {
        if (zonaFragmento.dataset.abierto) {
          zonaFragmento.innerHTML = "";
          delete zonaFragmento.dataset.abierto;
          return;
        }
        zonaFragmento.dataset.abierto = "1";
        zonaFragmento.innerHTML = `
          <textarea class="editor-fragmento" id="editorFragmento"
            placeholder="Peguen aquí el fragmento exacto de su edición de «Chac Mool»…">${Fragmentos.leer(f.id) || ""}</textarea>
          <div class="lectura-acciones">
            <button class="btn-sec" id="btnGuardarFragmento">GUARDAR</button>
            <button class="btn-sec" id="btnBorrarFragmento">BORRAR</button>
          </div>
          <p class="aviso"><span>ℹ️</span> Se guarda solo en este navegador (localStorage). Para dejarlo fijo en el proyecto, péguenlo en <b>js/contenido.js</b> → <b>fragmentos[0].texto</b> y pongan <b>pendiente: false</b>.</p>`;

        cont.querySelector("#btnGuardarFragmento").addEventListener("click", () => {
          const valor = cont.querySelector("#editorFragmento").value.trim();
          Fragmentos.guardar(f.id, valor);
          const destino = cont.querySelector("#textoFragmento");
          if (valor) {
            destino.textContent = `«${valor}»`;
            destino.classList.remove("pendiente");
          } else {
            destino.textContent = "«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»";
            destino.classList.add("pendiente");
          }
          Sonido.reproducir("varOk");
        });

        cont.querySelector("#btnBorrarFragmento").addEventListener("click", () => {
          Fragmentos.guardar(f.id, "");
          cont.querySelector("#editorFragmento").value = "";
          const destino = cont.querySelector("#textoFragmento");
          destino.textContent = "«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»";
          destino.classList.add("pendiente");
        });
      });
    }
  };

  /* =================================================================
     14 · MINUTO 90 — FINAL DEL PARTIDO Y RECOMENDACIÓN
     ================================================================= */
  const cierre = {
    id: "cierre", fase: "MINUTO 90", minuto: 90, intensidad: .85,
    titulo: "Minuto 90 — conclusión y recomendación",
    html: () => {
      const c = CONTENIDO.cierre;
      return `
      ${rotulo("MINUTO 90 — FINAL DEL PARTIDO", "rotulo-verde")}
      <h2 class="titular-medio">¿RECOMENDAMOS LEER <span class="acento">CHAC MOOL</span>?</h2>
      <p class="veredicto" style="margin:clamp(8px,1.2vh,14px) 0">⚽ ${c.veredicto}</p>
      <div class="grid grid-4">
        ${c.argumentos.map(a => `
          <div class="panel">
            ${et(a.tipo)}
            <p class="panel-titulo">${a.titulo}</p>
            <p>${a.texto}</p>
          </div>`).join("")}
      </div>`;
    }
  };

  /* =================================================================
     15 · CONFERENCIA DE PRENSA
     ================================================================= */
  const conferencia = {
    id: "conferencia", fase: "CONFERENCIA DE PRENSA", minuto: 90, intensidad: .92,
    titulo: "Conferencia de prensa — pregunta al curso",
    html: () => {
      const c = CONTENIDO.conferencia;
      return `
      <div class="conferencia">
        ${rotulo("🎙️ CONFERENCIA DE PRENSA · PREGUNTA ABIERTA AL CURSO", "rotulo-piedra")}
        <p class="conferencia-micro">🎙️</p>
        <h2 class="conferencia-pregunta">${c.pregunta}</h2>
        <ul class="conferencia-apoyos" id="apoyos" hidden>
          ${c.apoyos.map(a => `<li>${a}</li>`).join("")}
        </ul>
        <div class="lectura-acciones">
          <button class="btn-sec" id="btnApoyos">MOSTRAR PREGUNTAS DE APOYO</button>
        </div>
      </div>`;
    },
    init(cont) {
      const lista = cont.querySelector("#apoyos");
      cont.querySelector("#btnApoyos").addEventListener("click", e => {
        lista.hidden = !lista.hidden;
        e.target.textContent = lista.hidden ? "MOSTRAR PREGUNTAS DE APOYO" : "OCULTAR PREGUNTAS DE APOYO";
      });
    }
  };

  /* =================================================================
     16 · PANTALLA FINAL
     ================================================================= */
  const final = {
    id: "final", fase: "FIN DEL PARTIDO", minuto: 90, intensidad: 1,
    titulo: "Pantalla final",
    html: () => `
      <div class="final">
        ${rotulo("FIN DEL PARTIDO · MUNDIAL LITERARIO", "rotulo-piedra")}
        <div class="final-marcador">
          <span class="final-equipo">${bandera} MÉXICO<small>CARLOS FUENTES</small></span>
          <span class="final-goles"><b id="finalLocal">4</b> – <b id="finalVisita">0</b></span>
          <span class="final-equipo" style="opacity:.7">LECTURA<br>SUPERFICIAL<small>ELIMINADA</small></span>
        </div>
        <h2 class="titular" style="margin-top:clamp(8px,1.6vh,20px)">CHAC MOOL</h2>
        <p class="final-frase">«${CONTENIDO.cierre.frase}»</p>
        <div class="lectura-acciones" style="margin-top:8px">
          <button class="btn-sec" id="btnVolverInicio">⟲ VOLVER AL INICIO</button>
        </div>
        <p class="portada-pie">Exposición sobre «Chac Mool», de Carlos Fuentes (Los días enmascarados, 1954).</p>
      </div>`,
    init(cont, api) {
      cont.querySelector("#finalLocal").textContent = api.goles();
      cont.querySelector("#btnVolverInicio").addEventListener("click", () => api.reiniciar());
      Sonido.reproducir("piedra");
    }
  };

  return [
    portada, previa, dt, figura, alineacion, inicio, tema, entretiempo,
    problematica, varLiterario, prediccion, interpretacion, jugadaClave,
    cierre, conferencia, final
  ];
})();
