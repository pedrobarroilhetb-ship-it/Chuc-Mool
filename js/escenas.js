/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   escenas.js · las 17 etapas de la exposición
   ---------------------------------------------------------------------
   Criterio de pantalla: poco texto visible. Lo que se ve es un titular
   corto; el detalle aparece solo si tocan la tarjeta. Ustedes hablan.
   ===================================================================== */

const Escenas = (() => {

  /* ---------- piezas reutilizables ---------------------------------- */
  const ET = {
    hecho: '<span class="etiqueta etiqueta-hecho">HECHO DEL CUENTO</span>',
    dato: '<span class="etiqueta etiqueta-dato">DATO VERIFICABLE</span>',
    interpretacion: '<span class="etiqueta etiqueta-interpretacion">INTERPRETACIÓN NUESTRA</span>'
  };

  const rotulo = (txt, clase = "") => `<p class="rotulo ${clase}">${txt}</p>`;
  const bandera = `<span class="bandera" aria-hidden="true"><i></i><i></i><i></i></span>`;

  /* Tarjeta que se abre al tocarla: en pantalla solo se ve el titular. */
  const tarjeta = t => `
    <button class="tarjeta" data-revelar>
      <span class="tarjeta-clave">${t.clave || ""}</span>
      <span class="tarjeta-breve">${t.breve}</span>
      <span class="tarjeta-mas" aria-hidden="true">+</span>
      <span class="tarjeta-detalle">${ET[t.tipo] || ""}<span>${t.detalle}</span></span>
    </button>`;

  /* =================================================================
     1 · PORTADA
     ================================================================= */
  const portada = {
    id: "portada", fase: "PREVIA", minuto: 0, intensidad: 0,
    titulo: "Portada",
    html: () => `
      <div class="portada">
        <p class="portada-supra">COPA DEL MUNDO DE LA LITERATURA</p>
        <h1 class="portada-titulo">CHAC MOOL</h1>
        <p class="portada-sub">MUNDIAL LITERARIO</p>
        <p class="portada-pais">${bandera} MÉXICO · CARLOS FUENTES</p>
        <button class="btn-entrar" id="btnEntrar">ENTRAR AL ESTADIO</button>
        <p class="portada-pie">8 momentos para jugar · → avanzar · P notas · M sonido · F pantalla completa</p>
      </div>`,
    init(cont, api) {
      cont.querySelector("#btnEntrar").addEventListener("click", () => { Sonido.reproducir("silbato"); api.siguiente(); });
    }
  };

  /* =================================================================
     2 · PREVIA — MÉXICO Y SU CONTEXTO
     ================================================================= */
  const previa = {
    id: "previa", fase: "LA SELECCIÓN", minuto: 0, intensidad: .04,
    titulo: "Previa — México y su contexto",
    html: () => {
      const s = CONTENIDO.seleccion;
      return `
      ${rotulo("PREVIA · PRESENTACIÓN DE LA SELECCIÓN")}
      <h2 class="titular">SELECCIÓN <span class="acento">${s.pais}</span></h2>
      <div class="tira-datos">
        ${s.ficha.map(f => `<span><b>${f.rotulo}</b>${f.valor}</span>`).join("")}
      </div>
      <div class="grid grid-4 mt">
        ${s.contexto.map(tarjeta).join("")}
      </div>
      <p class="pie-escena">Toquen cada tarjeta para abrir el detalle.</p>`;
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
      ${rotulo("CUERPO TÉCNICO", "rotulo-oro")}
      <div class="ficha">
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
      <div class="grid grid-lateral mt">
        <div class="grid">
          ${d.claves.map(tarjeta).join("")}
        </div>
        <div class="palmares">
          ${d.obras.map(o => `
            <div class="palmares-fila ${o.anio === "1954" ? "destacada" : ""}">
              <span class="palmares-anio">${o.anio}</span>
              <span class="palmares-titulo">${o.titulo}${o.nota ? `<i>${o.nota}</i>` : ""}</span>
            </div>`).join("")}
        </div>
      </div>`;
    }
  };

  /* =================================================================
     4 · LA FIGURA — EL CUENTO
     ================================================================= */
  const figura = {
    id: "figura", fase: "LA FIGURA", minuto: 0, intensidad: .12,
    titulo: "La figura — el cuento",
    alEntrar: api => api.gol("contexto", "COMPRENDER EL CONTEXTO"),
    html: () => {
      const f = CONTENIDO.figura;
      return `
      ${rotulo("LA FIGURA DEL EQUIPO · NÚMERO 9")}
      <h2 class="titular">${f.titulo}</h2>
      <p class="bajada">${f.subtitulo}</p>
      <div class="grid grid-4 mt">
        ${f.tarjetas.map(tarjeta).join("")}
      </div>`;
    }
  };

  /* =================================================================
     5 · ALINEACIÓN — minijuego 1 (arrastrar a la cancha)
     ================================================================= */
  const alineacion = {
    id: "alineacion", fase: "ALINEACIÓN", minuto: 0, intensidad: .16,
    titulo: "Alineación — personajes (juego 1)",
    html: () => `
      ${rotulo("JUEGO 1 · ARMEN LA FORMACIÓN", "rotulo-verde")}
      <h2 class="titular-medio">¿QUIÉN JUEGA DÓNDE?</h2>
      ${Minijuegos.alineacion.html()}`,
    init: (cont, api) => Minijuegos.alineacion.init(cont, api),
    resolver: cont => Minijuegos.alineacion.resolver(cont)
  };

  /* =================================================================
     6 · ¿QUIÉN LO CUENTA? — minijuego 2 (narrador) + conflicto
     ================================================================= */
  const narrador = {
    id: "narrador", fase: "PITIDO INICIAL", minuto: 1, intensidad: .2,
    titulo: "Pitido inicial — narrador (juego 2)",
    html: () => `
      ${rotulo("JUEGO 2 · MINUTO 1 — RUEDA EL BALÓN", "rotulo-verde")}
      <h2 class="titular-medio">${CONTENIDO.minijuegos.narrador.titulo}</h2>
      ${Minijuegos.narrador.html()}
      <div class="grid grid-2 mt">
        ${tarjeta(CONTENIDO.partido.conflicto)}
        ${tarjeta(CONTENIDO.partido.ambiente)}
      </div>`,
    init: (cont, api) => Minijuegos.narrador.init(cont, api),
    resolver: cont => Minijuegos.narrador.resolver(cont)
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
      <p class="frase-clave">${t.frase}</p>
      <div class="grid grid-3 mt">
        ${t.puntos.map(tarjeta).join("")}
      </div>`;
    }
  };

  /* =================================================================
     8 · ENTRETIEMPO — minijuego 3
     ================================================================= */
  const entretiempo = {
    id: "entretiempo", fase: "ENTRETIEMPO", minuto: 45, intensidad: .38,
    titulo: "Minuto 45 — entretiempo (juego 3)",
    html: () => `
      ${rotulo("JUEGO 3 · MINUTO 45 — ENTRETIEMPO", "rotulo-oro")}
      <h2 class="titular-medio">¿QUÉ PASA EN EL PARTIDO?</h2>
      ${Minijuegos.entretiempo.html()}`,
    init: (cont, api) => Minijuegos.entretiempo.init(cont, api)
  };

  /* =================================================================
     9 · MINUTO 58 — PROBLEMÁTICA
     ================================================================= */
  const problematica = {
    id: "problematica", fase: "SEGUNDO TIEMPO", minuto: 58, intensidad: .5,
    titulo: "Minuto 58 — problemática",
    alEntrar: api => api.gol("conflicto", "COMPRENDER EL CONFLICTO"),
    html: () => {
      const p = CONTENIDO.analisis.problematica;
      return `
      ${rotulo(p.rotulo)}
      <h2 class="titular-medio">${p.titulo}</h2>
      <p class="frase-clave">${p.frase}</p>
      <div class="grid grid-3 mt">
        ${p.puntos.map(tarjeta).join("")}
      </div>`;
    }
  };

  /* =================================================================
     10 · MINUTO 63 — EL AGUA SUBE (minijuego 4, símbolo)
     ================================================================= */
  const simbolo = {
    id: "simbolo", fase: "EL SÍMBOLO", minuto: 63, intensidad: .58,
    titulo: "Minuto 63 — el agua (juego 4)",
    html: () => {
      const s = CONTENIDO.analisis.simbolo;
      return `
      ${rotulo("JUEGO 4 · " + s.rotulo, "rotulo-piedra")}
      <h2 class="titular-medio">SÍMBOLO: <span class="acento">${s.titulo}</span></h2>
      <p class="frase-clave">${s.frase}</p>
      ${Minijuegos.agua.html()}
      <div class="mt">${tarjeta(s.recurso)}</div>`;
    },
    init: (cont, api) => Minijuegos.agua.init(cont, api),
    resolver: cont => Minijuegos.agua.resolver(cont)
  };

  /* =================================================================
     11 · VAR LITERARIO — minijuego 5
     ================================================================= */
  const varLiterario = {
    id: "varLiterario", fase: "VAR LITERARIO", minuto: 68, intensidad: .64,
    titulo: "Minuto 68 — VAR literario (juego 5)",
    html: () => `
      ${rotulo("JUEGO 5 · REVISIÓN EN LA PANTALLA", "rotulo-piedra")}
      <h2 class="titular-medio">VAR LITERARIO</h2>
      ${Minijuegos.varLiterario.html()}`,
    init: (cont, api) => Minijuegos.varLiterario.init(cont, api)
  };

  /* =================================================================
     12 · PREDICCIÓN DEL CURSO — minijuego 6
     ================================================================= */
  const prediccion = {
    id: "prediccion", fase: "PREDICCIÓN", minuto: 74, intensidad: .7,
    titulo: "Minuto 74 — predicción del curso (juego 6)",
    alEntrar: api => api.gol("simbolo", "INTERPRETAR EL SÍMBOLO"),
    html: () => `
      ${rotulo("JUEGO 6 · CONSULTA A LA TRIBUNA", "rotulo-oro")}
      <h2 class="titular-medio">¿USTEDES QUÉ CREEN?</h2>
      ${Minijuegos.prediccion.html()}`,
    init: (cont, api) => Minijuegos.prediccion.init(cont, api)
  };

  /* =================================================================
     13 · MINUTO 78 — ARMEN LA JUGADA (minijuego 7, interpretación)
     ================================================================= */
  const interpretacion = {
    id: "interpretacion", fase: "JUGADA CLAVE", minuto: 78, intensidad: .78,
    titulo: "Minuto 78 — interpretación propia (juego 7)",
    html: () => {
      const i = CONTENIDO.analisis.interpretacion;
      return `
      ${rotulo("JUEGO 7 · " + i.rotulo, "rotulo-piedra")}
      <h2 class="titular-medio">${i.titulo}</h2>
      <p class="frase-clave tesis">${i.tesis}</p>
      ${Minijuegos.jugada.html()}
      <div class="grid grid-2 mt">
        ${tarjeta(Object.assign({ clave: "REMATE" }, i.remate))}
        ${tarjeta(i.contraste)}
      </div>`;
    },
    init: (cont, api) => Minijuegos.jugada.init(cont, api),
    resolver: cont => Minijuegos.jugada.resolver(cont)
  };

  /* =================================================================
     14 · JUGADA CLAVE — LECTURA EN VOZ ALTA
     ================================================================= */
  const jugadaClave = {
    id: "jugadaClave", fase: "LECTURA EN VOZ ALTA", minuto: 85, intensidad: .74,
    titulo: "Jugada clave — lectura del fragmento",
    alEntrar: api => api.gol("interpretacion", "INTERPRETACIÓN PROPIA"),
    html: () => {
      const f = CONTENIDO.fragmentos[0];
      const guardado = Fragmentos.leer(f.id);
      const pendiente = !guardado && f.pendiente;
      return `
      ${rotulo("⚽ LA JUGADA CLAVE · REPETICIÓN", "rotulo-oro")}
      <div class="lectura">
        <h2 class="titular-chico">LECTURA EN VOZ ALTA</h2>
        <div class="lectura-caja">
          <p class="lectura-texto ${pendiente ? "pendiente" : ""}" id="textoFragmento">${pendiente ? "«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»" : `«${guardado || f.texto}»`}</p>
        </div>
        <p class="lectura-meta">${f.ubicacion} · ${f.duracion}</p>
        <div class="lectura-acciones">
          <button class="btn-sec" id="btnPorQue">¿POR QUÉ ESTE FRAGMENTO?</button>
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
        zonaPorQue.innerHTML = `<div class="resultado ok"><p>${f.porQue}</p></div>`;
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
            placeholder="Peguen aquí el fragmento exacto de su edición…">${Fragmentos.leer(f.id) || ""}</textarea>
          <div class="lectura-acciones">
            <button class="btn-sec" id="btnGuardarFragmento">GUARDAR</button>
            <button class="btn-sec" id="btnBorrarFragmento">BORRAR</button>
          </div>
          <p class="pista">Se guarda en este navegador. Para dejarlo fijo: js/contenido.js → fragmentos[0].texto</p>`;

        const pintar = valor => {
          const destino = cont.querySelector("#textoFragmento");
          destino.textContent = valor ? `«${valor}»` : "«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»";
          destino.classList.toggle("pendiente", !valor);
        };

        cont.querySelector("#btnGuardarFragmento").addEventListener("click", () => {
          const valor = cont.querySelector("#editorFragmento").value.trim();
          Fragmentos.guardar(f.id, valor);
          pintar(valor);
          Sonido.reproducir("varOk");
        });
        cont.querySelector("#btnBorrarFragmento").addEventListener("click", () => {
          Fragmentos.guardar(f.id, "");
          cont.querySelector("#editorFragmento").value = "";
          pintar("");
        });
      });
    }
  };

  /* =================================================================
     15 · MINUTO 90 — CIERRE Y RECOMENDACIÓN
     ================================================================= */
  const cierre = {
    id: "cierre", fase: "MINUTO 90", minuto: 90, intensidad: .84,
    titulo: "Minuto 90 — conclusión y recomendación",
    html: () => {
      const c = CONTENIDO.cierre;
      return `
      ${rotulo("MINUTO 90 — FINAL DEL PARTIDO", "rotulo-verde")}
      <h2 class="titular-medio">¿LO RECOMENDAMOS?</h2>
      <p class="veredicto">⚽ ${c.veredicto}</p>
      <div class="grid grid-4 mt">
        ${c.argumentos.map(tarjeta).join("")}
      </div>`;
    }
  };

  /* =================================================================
     16 · TANDA DE PENALES — minijuego 8
     ================================================================= */
  const penales = {
    id: "penales", fase: "PENALES", minuto: 90, intensidad: .88,
    titulo: "Tanda de penales — repaso con el curso (juego 8)",
    html: () => `
      ${rotulo("JUEGO 8 · DEFINICIÓN A PENALES", "rotulo-oro")}
      <h2 class="titular-medio">${CONTENIDO.minijuegos.penales.titulo}</h2>
      ${Minijuegos.penales.html()}`,
    init: (cont, api) => Minijuegos.penales.init(cont, api)
  };

  /* =================================================================
     17 · CONFERENCIA DE PRENSA
     ================================================================= */
  const conferencia = {
    id: "conferencia", fase: "CONFERENCIA DE PRENSA", minuto: 90, intensidad: .94,
    titulo: "Conferencia de prensa — pregunta al curso",
    html: () => {
      const c = CONTENIDO.conferencia;
      return `
      <div class="conferencia">
        ${rotulo("🎙️ CONFERENCIA DE PRENSA", "rotulo-piedra")}
        <h2 class="conferencia-pregunta">${c.pregunta}</h2>
        <ul class="conferencia-apoyos" id="apoyos" hidden>
          ${c.apoyos.map(a => `<li>${a}</li>`).join("")}
        </ul>
        <div class="lectura-acciones">
          <button class="btn-sec" id="btnApoyos">PREGUNTAS DE APOYO</button>
        </div>
      </div>`;
    },
    init(cont) {
      const lista = cont.querySelector("#apoyos");
      cont.querySelector("#btnApoyos").addEventListener("click", e => {
        lista.hidden = !lista.hidden;
        e.target.textContent = lista.hidden ? "PREGUNTAS DE APOYO" : "OCULTAR APOYO";
      });
    }
  };

  /* =================================================================
     18 · PANTALLA FINAL
     ================================================================= */
  const final = {
    id: "final", fase: "FIN DEL PARTIDO", minuto: 90, intensidad: 1,
    titulo: "Pantalla final",
    html: () => `
      <div class="final">
        ${rotulo("FIN DEL PARTIDO", "rotulo-piedra")}
        <div class="final-marcador">
          <span class="final-equipo">${bandera} MÉXICO<small>CARLOS FUENTES</small></span>
          <span class="final-goles"><b id="finalLocal">4</b> – <b>0</b></span>
          <span class="final-equipo" style="opacity:.7">LECTURA<br>SUPERFICIAL<small>ELIMINADA</small></span>
        </div>
        <h2 class="titular">CHAC MOOL</h2>
        <p class="final-frase">«${CONTENIDO.cierre.frase}»</p>
        <button class="btn-sec" id="btnVolverInicio">⟲ VOLVER AL INICIO</button>
      </div>`,
    init(cont, api) {
      cont.querySelector("#finalLocal").textContent = api.goles();
      cont.querySelector("#btnVolverInicio").addEventListener("click", () => api.reiniciar());
      Sonido.reproducir("piedra");
    }
  };

  return [
    portada, previa, dt, figura, alineacion, narrador, tema, entretiempo,
    problematica, simbolo, varLiterario, prediccion, interpretacion,
    jugadaClave, cierre, penales, conferencia, final
  ];
})();
