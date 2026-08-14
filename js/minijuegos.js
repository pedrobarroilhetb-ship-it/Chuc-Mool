/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   minijuegos.js · los 8 momentos interactivos
   Regla de oro: NUNCA se puede quedar atrapado. El botón CONTINUAR y la
   tecla → funcionan siempre, se juegue o no, se acierte o no.
   ===================================================================== */

const Minijuegos = (() => {

  const barajar = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const LETRAS = ["A", "B", "C", "D"];

  /* =================================================================
     HELPER · arrastrar fichas hasta destinos
     Funciona con mouse (arrastrar) y con toque/clic (tocar ficha,
     tocar destino). En una sala de clases el clic es más seguro.
     ================================================================= */
  function conectar(cont, opciones) {
    const { fichas, destinos, correcto, colocar, error, completo } = opciones;
    let elegida = null;
    let colocadas = 0;
    const total = fichas.length;

    const marcarElegida = ficha => {
      fichas.forEach(f => f.classList.remove("elegida"));
      if (ficha) ficha.classList.add("elegida");
      elegida = ficha;
      destinos.forEach(d => d.classList.toggle("esperando", !!ficha && !d.dataset.lleno));
    };

    const intentar = (ficha, destino) => {
      if (!ficha || destino.dataset.lleno) return;
      if (correcto(ficha, destino)) {
        destino.dataset.lleno = "1";
        ficha.classList.add("colocada");
        ficha.setAttribute("draggable", "false");
        colocar(ficha, destino);
        marcarElegida(null);
        Sonido.reproducir("varOk");
        colocadas++;
        if (colocadas === total) completo();
      } else {
        destino.classList.add("sacudida");
        setTimeout(() => destino.classList.remove("sacudida"), 420);
        Sonido.reproducir("tarjeta");
        if (error) error(ficha, destino);
      }
    };

    fichas.forEach(ficha => {
      ficha.addEventListener("click", () => {
        if (ficha.classList.contains("colocada")) return;
        marcarElegida(elegida === ficha ? null : ficha);
        Sonido.reproducir("gota");
      });
      ficha.addEventListener("dragstart", ev => {
        if (ficha.classList.contains("colocada")) return ev.preventDefault();
        marcarElegida(ficha);
        ev.dataTransfer.effectAllowed = "move";
        ev.dataTransfer.setData("text/plain", ficha.dataset.id || "");
      });
      ficha.addEventListener("dragend", () => destinos.forEach(d => d.classList.remove("encima")));
    });

    destinos.forEach(destino => {
      destino.addEventListener("click", () => intentar(elegida, destino));
      destino.addEventListener("dragover", ev => {
        if (destino.dataset.lleno) return;
        ev.preventDefault();
        destino.classList.add("encima");
      });
      destino.addEventListener("dragleave", () => destino.classList.remove("encima"));
      destino.addEventListener("drop", ev => {
        ev.preventDefault();
        destino.classList.remove("encima");
        intentar(elegida, destino);
      });
    });
  }

  /* =================================================================
     HELPER · secuencia: tocar fichas en el orden correcto
     ================================================================= */
  function secuencia(fichas, opciones) {
    const { alAcertar, alFallar, completo } = opciones;
    let siguiente = 1;
    fichas.forEach(ficha => {
      ficha.addEventListener("click", () => {
        if (ficha.classList.contains("colocada")) return;
        if (+ficha.dataset.orden === siguiente) {
          ficha.classList.add("colocada");
          ficha.querySelector(".ficha-orden").textContent = siguiente;
          Sonido.reproducir("varOk");
          alAcertar(ficha, siguiente);
          siguiente++;
          if (siguiente > fichas.length) completo();
        } else {
          ficha.classList.add("sacudida");
          setTimeout(() => ficha.classList.remove("sacudida"), 420);
          Sonido.reproducir("tarjeta");
          if (alFallar) alFallar(ficha, siguiente);
        }
      });
    });
  }

  /* =================================================================
     1 · ALINEACIÓN — arrastrar cada personaje a su puesto
     ================================================================= */
  const alineacion = {
    html() {
      const p = CONTENIDO.personajes;
      return `
      <div class="tablero">
        <div class="campo" id="campo">
          ${p.map(j => `
            <div class="puesto" data-id="${j.id}"
                 style="left:${j.posicion.x}%;top:${j.posicion.y}%">
              <span class="puesto-circulo">?</span>
              <span class="puesto-datos">
                <b>${j.puesto}</b>
                <i>${j.funcion}</i>
              </span>
            </div>`).join("")}
          <svg class="campo-lineas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="9,50 37,26 52,72 80,44" fill="none"
                      stroke="rgba(217,178,90,.55)" stroke-width=".5" stroke-dasharray="2 2"/>
          </svg>
        </div>
        <div class="banca" id="banca">
          <p class="banca-titulo">CONVOCADOS · arrastren o toquen</p>
          <div class="banca-fichas">
            ${barajar(p.slice()).map(j => `
              <button class="ficha" draggable="true" data-id="${j.id}">
                <span class="ficha-dorsal">${j.dorsal}</span>${j.nombre}
              </button>`).join("")}
          </div>
          <p class="pista" id="pistaAlineacion">Toquen un nombre y después su puesto en la cancha.</p>
        </div>
      </div>`;
    },

    init(cont, api) {
      const campo = cont.querySelector("#campo");
      if (!campo) return;
      const pista = cont.querySelector("#pistaAlineacion");
      const fichas = [...cont.querySelectorAll("#banca .ficha")];
      const destinos = [...campo.querySelectorAll(".puesto")];

      conectar(cont, {
        fichas, destinos,
        correcto: (f, d) => f.dataset.id === d.dataset.id,
        colocar: (f, d) => {
          const j = CONTENIDO.personajes.find(x => x.id === d.dataset.id);
          d.classList.add("ocupado");
          d.querySelector(".puesto-circulo").textContent = j.dorsal;
          d.querySelector(".puesto-datos").innerHTML = `<b>${j.nombre}</b><i>${j.funcion}</i>`;
          pista.textContent = j.detalle;   // la ficha queda en la banca como checklist
        },
        error: () => { pista.textContent = "Ese no es su lugar. Piensen qué hace ese personaje en el relato."; },
        completo: () => {
          campo.classList.add("completo");
          pista.innerHTML = "<b>✅ ALINEACIÓN CONFIRMADA</b>";
          Efectos.anuncio("ALINEACIÓN<br>CONFIRMADA", "MÉXICO SALE A LA CANCHA", "", 1600);
          Sonido.reproducir("silbato");
        }
      });
    },

    resolver(cont) {
      const campo = cont.querySelector("#campo");
      if (!campo) return;
      campo.querySelectorAll(".puesto").forEach(d => {
        if (d.dataset.lleno) return;
        const j = CONTENIDO.personajes.find(x => x.id === d.dataset.id);
        d.dataset.lleno = "1";
        d.classList.add("ocupado");
        d.querySelector(".puesto-circulo").textContent = j.dorsal;
        d.querySelector(".puesto-datos").innerHTML = `<b>${j.nombre}</b><i>${j.funcion}</i>`;
      });
      cont.querySelectorAll("#banca .ficha").forEach(f => f.classList.add("colocada"));
      campo.classList.add("completo");
      cont.querySelector("#pistaAlineacion").innerHTML = "<b>✅ ALINEACIÓN CONFIRMADA</b>";
    }
  };

  /* =================================================================
     2 · ¿QUIÉN LO CUENTA? — tipo de narrador
     ================================================================= */
  const narrador = {
    html() {
      const j = CONTENIDO.minijuegos.narrador;
      return `
      <p class="instruccion">${j.instruccion}</p>
      <div class="voces">
        ${j.voces.map(v => `
          <div class="voz" data-id="${v.id}">
            <span class="voz-icono">${v.icono}</span>
            <span class="voz-nombre">${v.nombre}</span>
            <span class="voz-caja"></span>
          </div>`).join("")}
      </div>
      <div class="banca-fichas centrada" id="hechos">
        ${barajar(j.hechos.slice()).map((h, i) => `
          <button class="ficha ficha-ancha" draggable="true" data-id="h${i}" data-voz="${h.voz}">${h.texto}</button>`).join("")}
      </div>
      <p class="pista" id="pistaNarrador">Cada hecho se cuenta desde una sola voz.</p>`;
    },

    init(cont) {
      const zona = cont.querySelector("#hechos");
      if (!zona) return;
      const pista = cont.querySelector("#pistaNarrador");
      const fichas = [...zona.querySelectorAll(".ficha")];
      const destinos = [...cont.querySelectorAll(".voz")];

      conectar(cont, {
        fichas, destinos,
        correcto: (f, d) => f.dataset.voz === d.dataset.id,
        colocar: (f, d) => {
          delete d.dataset.lleno;                       // admite varios hechos
          const caja = d.querySelector(".voz-caja");
          const marca = document.createElement("span");
          marca.className = "voz-item";
          marca.textContent = f.textContent;
          caja.appendChild(marca);
          f.hidden = true;
        },
        error: () => { pista.textContent = "No: fíjense en quién puede haber visto eso."; },
        completo: () => {
          pista.innerHTML = `<b>${CONTENIDO.minijuegos.narrador.cierre}</b>`;
          Efectos.anuncio("VOCES<br>IDENTIFICADAS", "DOBLE NARRADOR CONFIRMADO", "", 1500);
          Sonido.reproducir("varOk");
        }
      });
    },

    resolver(cont) {
      cont.querySelectorAll("#hechos .ficha").forEach(f => {
        if (f.hidden) return;
        const destino = cont.querySelector(`.voz[data-id="${f.dataset.voz}"] .voz-caja`);
        const marca = document.createElement("span");
        marca.className = "voz-item";
        marca.textContent = f.textContent;
        destino.appendChild(marca);
        f.hidden = true;
      });
      cont.querySelector("#pistaNarrador").innerHTML = `<b>${CONTENIDO.minijuegos.narrador.cierre}</b>`;
    }
  };

  /* =================================================================
     3 · ENTRETIEMPO — pregunta de interpretación
     ================================================================= */
  const entretiempo = {
    html() {
      const j = CONTENIDO.minijuegos.entretiempo;
      return `
      <p class="juego-pregunta">${j.pregunta}</p>
      <div class="opciones" id="juegoEntretiempo">
        ${j.opciones.map((o, i) => `
          <button class="opcion" data-i="${i}"><span class="clave">${LETRAS[i]}</span><span>${o.texto}</span></button>`).join("")}
      </div>
      <div id="entretiempoResultado"></div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoEntretiempo");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.entretiempo;
      const salida = cont.querySelector("#entretiempoResultado");
      let respondido = false;

      zona.querySelectorAll(".opcion").forEach(btn => btn.addEventListener("click", () => {
        if (respondido) return;
        respondido = true;
        const i = +btn.dataset.i;
        const op = j.opciones[i];
        zona.querySelectorAll(".opcion").forEach((b, k) => {
          b.disabled = true;
          if (j.opciones[k].correcta) b.classList.add("correcta");
          else if (k === i) b.classList.add("incorrecta");
        });

        if (op.correcta) {
          Efectos.anuncio("¡GOL!", "MÉXICO SE PONE EN VENTAJA", "", 1700);
          Sonido.reproducir("gol");
          api.gol("conflicto", "COMPRENDER EL CONFLICTO");
        } else {
          Efectos.anuncio("TARJETA AMARILLA", "REVISEN LA EVIDENCIA", "amarilla", 1700);
          Sonido.reproducir("tarjeta");
        }

        salida.innerHTML = `
          <div class="resultado ${op.correcta ? "ok" : "mal"}">
            <p class="resultado-titulo">${op.correcta ? "⚽ ¡GOL!" : "🟨 TARJETA AMARILLA"}</p>
            <p>${op.feedback}</p>
            <p>${j.explicacion}</p>
          </div>`;
        salida.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }));
    }
  };

  /* =================================================================
     4 · EL AGUA SUBE — ordenar el recorrido del símbolo
     ================================================================= */
  const agua = {
    html() {
      const j = CONTENIDO.minijuegos.agua;
      return `
      <p class="instruccion">${j.instruccion}</p>
      <div class="tablero-agua">
        <div class="medidor" aria-hidden="true"><span class="medidor-nivel" id="nivelAgua"></span></div>
        <div class="banca-fichas" id="pasosAgua">
          ${barajar(j.pasos.slice()).map(p => `
            <button class="ficha ficha-ancha" data-orden="${p.orden}">
              <span class="ficha-orden">·</span>
              <span><b>${p.etiqueta}</b> — ${p.texto}</span>
            </button>`).join("")}
        </div>
      </div>
      <p class="pista" id="pistaAgua">¿Por dónde entra el agua primero?</p>`;
    },

    init(cont) {
      const zona = cont.querySelector("#pasosAgua");
      if (!zona) return;
      const pista = cont.querySelector("#pistaAgua");
      const nivel = cont.querySelector("#nivelAgua");
      const fichas = [...zona.querySelectorAll(".ficha")];
      const base = Efectos.intensidad;

      secuencia(fichas, {
        alAcertar: (ficha, paso) => {
          nivel.style.height = `${paso * 25}%`;
          Efectos.setIntensidad(Math.min(1, base + paso * 0.055));
          Sonido.reproducir("gota");
          pista.textContent = "Sigue subiendo…";
        },
        alFallar: () => { pista.textContent = "Todavía no. Ese momento viene después."; },
        completo: () => {
          pista.innerHTML = `<b>${CONTENIDO.minijuegos.agua.cierre}</b>`;
          Efectos.anuncio("EL AGUA<br>LLEGÓ ARRIBA", "CHAC MOOL DOMINA EL PARTIDO", "piedra", 1700);
          Sonido.reproducir("piedra");
        }
      });
    },

    resolver(cont) {
      const zona = cont.querySelector("#pasosAgua");
      if (!zona) return;
      [...zona.querySelectorAll(".ficha")]
        .sort((a, b) => a.dataset.orden - b.dataset.orden)
        .forEach(f => { f.classList.add("colocada"); f.querySelector(".ficha-orden").textContent = f.dataset.orden; });
      cont.querySelector("#nivelAgua").style.height = "100%";
      cont.querySelector("#pistaAgua").innerHTML = `<b>${CONTENIDO.minijuegos.agua.cierre}</b>`;
    }
  };

  /* =================================================================
     5 · VAR LITERARIO
     ================================================================= */
  const varLiterario = {
    html() {
      const j = CONTENIDO.minijuegos.var;
      return `
      <div class="var-caja">
        <p class="var-escena">${j.escena}</p>
        <p class="juego-pregunta">${j.pregunta}</p>
        <div class="opciones" id="juegoVar">
          ${j.opciones.map((o, i) => `
            <button class="opcion" data-i="${i}"><span class="clave">${LETRAS[i]}</span><span>${o.texto}</span></button>`).join("")}
        </div>
      </div>
      <div id="varResultado"></div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoVar");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.var;
      const salida = cont.querySelector("#varResultado");
      let respondido = false;

      zona.querySelectorAll(".opcion").forEach(btn => btn.addEventListener("click", () => {
        if (respondido) return;
        respondido = true;
        const i = +btn.dataset.i;
        const op = j.opciones[i];
        zona.querySelectorAll(".opcion").forEach(b => b.disabled = true);

        salida.innerHTML = `<div class="var-check parpadeo"><span>VAR CHECKING</span><span class="linea-var"></span></div>`;
        Sonido.reproducir("varBeep");

        setTimeout(() => {
          zona.querySelectorAll(".opcion").forEach((b, k) => {
            if (j.opciones[k].correcta) b.classList.add("correcta");
            else if (k === i) b.classList.add("incorrecta");
          });
          Efectos.anuncio(op.correcta ? "REVISIÓN<br>CONFIRMADA" : "EL VAR<br>CORRIGE", j.resolucion, op.correcta ? "" : "amarilla", 1700);
          Sonido.reproducir(op.correcta ? "varOk" : "tarjeta");
          salida.innerHTML = `
            <div class="resultado ${op.correcta ? "ok" : "mal"}">
              <p class="resultado-titulo">${op.correcta ? "✅ " + j.resolucion : "🟨 EL VAR CORRIGE LA JUGADA"}</p>
              <p>${op.feedback}</p>
            </div>`;
          salida.scrollIntoView({ behavior: "smooth", block: "nearest" });
          api.gol("simbolo", "INTERPRETAR EL SÍMBOLO");
        }, 2000);
      }));
    }
  };

  /* =================================================================
     6 · PREDICCIÓN DEL CURSO
     ================================================================= */
  const prediccion = {
    html() {
      const j = CONTENIDO.minijuegos.prediccion;
      return `
      <p class="juego-pregunta">${j.pregunta}</p>
      <div class="opciones" id="juegoPrediccion">
        ${j.opciones.map((o, i) => `
          <button class="opcion" data-i="${i}"><span class="clave">${o.clave}</span><span>${o.texto}</span></button>`).join("")}
      </div>
      <p class="pista" id="pistaPrediccion">🖐️ ${j.nota}</p>`;
    },

    init(cont) {
      const zona = cont.querySelector("#juegoPrediccion");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.prediccion;
      const pista = cont.querySelector("#pistaPrediccion");
      zona.querySelectorAll(".opcion").forEach(btn => btn.addEventListener("click", () => {
        zona.querySelectorAll(".opcion").forEach(b => b.classList.remove("elegida", "correcta"));
        btn.classList.add("elegida", "correcta");
        Sonido.reproducir("varOk");
        pista.innerHTML = `<b>MÁS VOTADA: ${j.opciones[+btn.dataset.i].clave}</b> — ahora vamos con el análisis del DT.`;
      }));
    }
  };

  /* =================================================================
     7 · ARMEN LA JUGADA — la interpretación se construye jugando
     ================================================================= */
  const jugada = {
    html() {
      const j = CONTENIDO.minijuegos.jugada;
      return `
      <p class="instruccion">${j.instruccion}</p>
      <div class="tablero-jugada">
        <figure class="cancha-mini">
          <svg viewBox="0 0 300 170" aria-hidden="true">
            <rect width="300" height="170" fill="#0a3a1e"/>
            <g stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none">
              <rect x="8" y="8" width="284" height="154"/>
              <line x1="150" y1="8" x2="150" y2="162"/>
              <circle cx="150" cy="85" r="26"/>
              <rect x="254" y="50" width="38" height="70"/>
            </g>
            <polyline class="pase" data-pase="1" points="40,130 120,110" />
            <polyline class="pase" data-pase="2" points="120,110 190,50" />
            <polyline class="pase" data-pase="3" points="190,50 276,85" />
            <circle class="balon-jugada" cx="40" cy="130" r="6" fill="#f1f5f0" stroke="#050906" stroke-width="1.5"/>
          </svg>
        </figure>
        <div class="banca-fichas" id="pasesJugada">
          ${barajar(j.pases.slice()).map(p => `
            <button class="ficha ficha-ancha" data-orden="${p.orden}" data-detalle="${p.detalle}">
              <span class="ficha-orden">·</span>
              <span><b>${p.etiqueta}</b> — ${p.breve}</span>
            </button>`).join("")}
        </div>
      </div>
      <p class="pista" id="pistaJugada">¿Con qué prueba parte el argumento?</p>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#pasesJugada");
      if (!zona) return;
      const pista = cont.querySelector("#pistaJugada");
      const svg = cont.querySelector(".cancha-mini svg");
      const balon = svg.querySelector(".balon-jugada");
      const fichas = [...zona.querySelectorAll(".ficha")];
      const destinos = [[120, 110], [190, 50], [276, 85]];

      secuencia(fichas, {
        alAcertar: (ficha, paso) => {
          svg.querySelector(`.pase[data-pase="${paso}"]`).classList.add("trazado");
          balon.setAttribute("cx", destinos[paso - 1][0]);
          balon.setAttribute("cy", destinos[paso - 1][1]);
          pista.textContent = ficha.dataset.detalle;
        },
        alFallar: () => { pista.textContent = "Esa prueba viene después. Empiecen por lo que ocurre primero."; },
        completo: () => {
          balon.classList.add("adentro");
          pista.innerHTML = `<b>⚽ ${CONTENIDO.minijuegos.jugada.gol}</b>`;
          Efectos.anuncio("¡GOLAZO!", "INTERPRETACIÓN ARMADA", "", 1800);
          Sonido.reproducir("gol");
          api.gol("interpretacion", "INTERPRETACIÓN PROPIA");
        }
      });
    },

    resolver(cont) {
      const zona = cont.querySelector("#pasesJugada");
      if (!zona) return;
      [...zona.querySelectorAll(".ficha")]
        .sort((a, b) => a.dataset.orden - b.dataset.orden)
        .forEach(f => { f.classList.add("colocada"); f.querySelector(".ficha-orden").textContent = f.dataset.orden; });
      cont.querySelectorAll(".pase").forEach(p => p.classList.add("trazado"));
      cont.querySelector(".balon-jugada").classList.add("adentro");
      cont.querySelector("#pistaJugada").innerHTML = `<b>⚽ ${CONTENIDO.minijuegos.jugada.gol}</b>`;
    }
  };

  /* =================================================================
     8 · TANDA DE PENALES — repaso final con el curso
     ================================================================= */
  const penales = {
    html() {
      const j = CONTENIDO.minijuegos.penales;
      return `
      <p class="instruccion">${j.instruccion}</p>
      <div class="tanda" id="tanda">
        <div class="marcadores" id="marcadoresPenales">
          ${j.tiros.map((_, i) => `<span class="tiro" data-tiro="${i}">○</span>`).join("")}
        </div>
        <div class="arco">
          <svg viewBox="0 0 300 150" aria-hidden="true">
            <rect x="30" y="20" width="240" height="110" fill="rgba(255,255,255,.04)" stroke="#f1f5f0" stroke-width="4"/>
            <path d="M30 20 L60 5 L270 5 L270 20" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2"/>
            <g stroke="rgba(255,255,255,.16)" stroke-width="1">
              ${Array.from({ length: 11 }, (_, i) => `<line x1="${34 + i * 23}" y1="20" x2="${34 + i * 23}" y2="130"/>`).join("")}
              ${Array.from({ length: 5 }, (_, i) => `<line x1="30" y1="${24 + i * 22}" x2="270" y2="${24 + i * 22}"/>`).join("")}
            </g>
            <text class="arquero" x="150" y="95" text-anchor="middle" font-size="46">🧤</text>
            <circle class="balon-penal" cx="150" cy="140" r="8" fill="#f1f5f0" stroke="#050906" stroke-width="2"/>
          </svg>
        </div>
        <div class="tiro-actual" id="tiroActual"></div>
      </div>`;
    },

    init(cont) {
      const tanda = cont.querySelector("#tanda");
      if (!tanda) return;
      const j = CONTENIDO.minijuegos.penales;
      const zona = cont.querySelector("#tiroActual");
      const balon = cont.querySelector(".balon-penal");
      const marcadores = cont.querySelectorAll(".tiro");
      let actual = 0, convertidos = 0, bloqueado = false;

      function pintar() {
        if (actual >= j.tiros.length) {
          zona.innerHTML = `
            <p class="resultado-titulo" style="text-align:center">TANDA TERMINADA · ${convertidos} DE ${j.tiros.length}</p>
            <p class="pista">${convertidos >= 4 ? "El curso leyó el cuento. Vamos a la conferencia de prensa."
              : "Buen intento: lo importante es que quedó claro de qué habla el cuento."}</p>`;
          return;
        }
        const t = j.tiros[actual];
        zona.innerHTML = `
          <p class="penal-numero">PENAL ${actual + 1} DE ${j.tiros.length}</p>
          <p class="juego-pregunta">${t.pregunta}</p>
          <div class="opciones opciones-par">
            ${t.opciones.map((o, i) => `<button class="opcion" data-i="${i}"><span class="clave">${LETRAS[i]}</span><span>${o}</span></button>`).join("")}
          </div>`;
        zona.querySelectorAll(".opcion").forEach(b => b.addEventListener("click", () => responder(+b.dataset.i, b)));
      }

      function responder(i, btn) {
        if (bloqueado) return;
        bloqueado = true;
        const t = j.tiros[actual];
        const acierta = i === t.correcta;
        zona.querySelectorAll(".opcion").forEach((b, k) => {
          b.disabled = true;
          if (k === t.correcta) b.classList.add("correcta");
          else if (k === i) b.classList.add("incorrecta");
        });

        // el balón viaja al arco y el arquero reacciona
        const arquero = cont.querySelector(".arquero");
        balon.classList.remove("gol", "atajado");
        void balon.getBoundingClientRect();
        balon.classList.add(acierta ? "gol" : "atajado");
        arquero.style.transform = acierta
          ? "translate(52px,18px) rotate(14deg)"     // se tira para el otro lado
          : "translate(2px,-34px) scale(1.15)";      // llega a la pelota

        const marca = marcadores[actual];
        marca.textContent = acierta ? "⚽" : "✖";
        marca.classList.add(acierta ? "convertido" : "errado");
        if (acierta) convertidos++;

        Efectos.anuncio(acierta ? "¡GOL!" : "¡LA ATAJÓ!", t.nota, acierta ? "" : "amarilla", 1500);
        Sonido.reproducir(acierta ? "gol" : "tarjeta");

        setTimeout(() => {
          arquero.style.transform = "";
          balon.classList.remove("gol", "atajado");
          actual++; bloqueado = false; pintar();
        }, 1800);
      }

      pintar();
    }
  };

  return { alineacion, narrador, entretiempo, agua, varLiterario, prediccion, jugada, penales };
})();
