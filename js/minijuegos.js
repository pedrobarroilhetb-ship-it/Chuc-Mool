/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   minijuegos.js · las 4 interacciones con el curso
   Regla de oro: NUNCA se puede quedar atrapado. El botón CONTINUAR
   de la barra inferior siempre funciona, se responda o no.
   ===================================================================== */

const Minijuegos = (() => {

  /* ---------- utilidades ------------------------------------------- */
  const barajar = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  const LETRAS = ["A", "B", "C", "D"];

  /* =================================================================
     MINIJUEGO 1 — ARMA LA ALINEACIÓN
     ================================================================= */
  const alineacion = {
    html() {
      const jugadores = CONTENIDO.personajes;
      const descripciones = barajar(jugadores.slice());
      return `
      <div class="alineacion" id="juegoAlineacion">
        <div>
          <p class="columna-titulo">CONVOCADOS</p>
          <div class="fichas-jugador">
            ${jugadores.map((p, i) => `
              <button class="ficha-jugador" data-id="${p.id}">
                <span class="num">${p.dorsal}</span>
                <span>${p.nombre}</span>
              </button>`).join("")}
          </div>
        </div>
        <div>
          <p class="columna-titulo">FUNCIÓN EN EL RELATO</p>
          <div class="fichas-jugador">
            ${descripciones.map(p => `
              <button class="desc-opcion" data-id="${p.id}">${p.descripcionJuego}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="alineacionEstado"></div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoAlineacion");
      if (!zona) return;
      const estado = cont.querySelector("#alineacionEstado");
      let seleccionado = null;
      let resueltos = 0;
      const total = CONTENIDO.personajes.length;

      zona.querySelectorAll(".ficha-jugador").forEach(btn => {
        btn.addEventListener("click", () => {
          if (btn.classList.contains("resuelta")) return;
          zona.querySelectorAll(".ficha-jugador").forEach(b => b.classList.remove("activa"));
          btn.classList.add("activa");
          seleccionado = btn;
          Sonido.reproducir("gota");
        });
      });

      zona.querySelectorAll(".desc-opcion").forEach(btn => {
        btn.addEventListener("click", () => {
          if (btn.classList.contains("resuelta")) return;
          if (!seleccionado) {
            estado.innerHTML = `<p class="aviso"><span>👉</span> Primero elijan un personaje de la izquierda.</p>`;
            return;
          }
          if (btn.dataset.id === seleccionado.dataset.id) {
            btn.classList.add("resuelta");
            seleccionado.classList.add("resuelta");
            seleccionado.classList.remove("activa");
            seleccionado = null;
            resueltos++;
            Sonido.reproducir("varOk");
            if (resueltos === total) {
              estado.innerHTML = `<p class="confirmado">✅ ALINEACIÓN CONFIRMADA</p>`;
              Efectos.anuncio("ALINEACIÓN<br>CONFIRMADA", "MÉXICO SALE A LA CANCHA", "", 1700);
              Sonido.reproducir("silbato");
            } else {
              estado.innerHTML = `<p class="aviso"><span>⚽</span> ${resueltos} de ${total} confirmados.</p>`;
            }
          } else {
            btn.classList.add("error");
            setTimeout(() => btn.classList.remove("error"), 450);
            Sonido.reproducir("tarjeta");
            estado.innerHTML = `<p class="aviso"><span>🟨</span> Esa no es su función. Revisen el rol dentro del relato.</p>`;
          }
        });
      });
    },

    resolver(cont) {
      // Atajo para el expositor (tecla S): completa la alineación.
      const zona = cont.querySelector("#juegoAlineacion");
      if (!zona) return false;
      zona.querySelectorAll(".ficha-jugador,.desc-opcion").forEach(b => {
        b.classList.add("resuelta");
        b.classList.remove("activa");
      });
      cont.querySelector("#alineacionEstado").innerHTML = `<p class="confirmado">✅ ALINEACIÓN CONFIRMADA</p>`;
      return true;
    }
  };

  /* =================================================================
     MINIJUEGO 2 — ¿QUÉ ESTÁ PASANDO EN EL PARTIDO?  (ENTRETIEMPO)
     ================================================================= */
  const entretiempo = {
    html() {
      const j = CONTENIDO.minijuegos.entretiempo;
      return `
      <div class="juego" id="juegoEntretiempo">
        <p class="juego-pregunta">${j.pregunta}</p>
        <div class="opciones">
          ${j.opciones.map((o, i) => `
            <button class="opcion" data-i="${i}">
              <span class="clave">${LETRAS[i]}</span>
              <span>${o.texto}</span>
            </button>`).join("")}
        </div>
        <div id="entretiempoResultado"></div>
      </div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoEntretiempo");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.entretiempo;
      const salida = cont.querySelector("#entretiempoResultado");
      let respondido = false;

      zona.querySelectorAll(".opcion").forEach(btn => {
        btn.addEventListener("click", () => {
          if (respondido) return;
          respondido = true;
          const i = +btn.dataset.i;
          const op = j.opciones[i];

          zona.querySelectorAll(".opcion").forEach((b, k) => {
            b.disabled = true;
            if (j.opciones[k].correcta) b.classList.add("correcta");
            else if (k === i) b.classList.add("incorrecta");
          });
          btn.classList.add("elegida");

          if (op.correcta) {
            Efectos.anuncio("¡GOL!", "MÉXICO SE PONE EN VENTAJA", "", 1800);
            Sonido.reproducir("gol");
            api.gol("conflicto", "COMPRENDER EL CONFLICTO");
          } else {
            Efectos.anuncio("🟨 TARJETA AMARILLA", "REVISA NUEVAMENTE LA EVIDENCIA", "amarilla", 1800);
            Sonido.reproducir("tarjeta");
          }

          salida.innerHTML = `
            <div class="resultado ${op.correcta ? "ok" : "mal"}">
              <p class="resultado-titulo">${op.correcta ? "⚽ ¡GOL!" : "🟨 TARJETA AMARILLA — REVISA LA EVIDENCIA"}</p>
              <p>${op.feedback}</p>
              <p><strong>La respuesta correcta es la ${LETRAS[j.opciones.findIndex(o => o.correcta)]}.</strong> ${j.explicacion}</p>
            </div>`;
          salida.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    }
  };

  /* =================================================================
     MINIJUEGO 3 — VAR LITERARIO
     ================================================================= */
  const varLiterario = {
    html() {
      const j = CONTENIDO.minijuegos.var;
      return `
      <div class="juego" id="juegoVar">
        <div class="var-caja">
          <p class="var-escena">${j.escena}</p>
          <p class="juego-pregunta">${j.pregunta}</p>
          <div class="opciones">
            ${j.opciones.map((o, i) => `
              <button class="opcion" data-i="${i}">
                <span class="clave">${LETRAS[i]}</span>
                <span>${o.texto}</span>
              </button>`).join("")}
          </div>
        </div>
        <div id="varResultado"></div>
      </div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoVar");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.var;
      const salida = cont.querySelector("#varResultado");
      let respondido = false;

      zona.querySelectorAll(".opcion").forEach(btn => {
        btn.addEventListener("click", () => {
          if (respondido) return;
          respondido = true;
          const i = +btn.dataset.i;
          const op = j.opciones[i];
          zona.querySelectorAll(".opcion").forEach(b => b.disabled = true);
          btn.classList.add("elegida");

          // Animación de revisión
          salida.innerHTML = `
            <div class="var-check parpadeo">
              <span>VAR CHECKING</span>
              <span class="linea-var"></span>
            </div>`;
          Sonido.reproducir("varBeep");

          setTimeout(() => {
            zona.querySelectorAll(".opcion").forEach((b, k) => {
              if (j.opciones[k].correcta) b.classList.add("correcta");
              else if (k === i) b.classList.add("incorrecta");
            });

            if (op.correcta) {
              Efectos.anuncio("REVISIÓN<br>CONFIRMADA", j.resolucion, "", 1800);
              Sonido.reproducir("varOk");
            } else {
              Efectos.anuncio("REVISIÓN<br>CORREGIDA", "EL VAR RECTIFICA LA JUGADA", "amarilla", 1800);
              Sonido.reproducir("tarjeta");
            }

            salida.innerHTML = `
              <div class="resultado ${op.correcta ? "ok" : "mal"}">
                <p class="resultado-titulo">${op.correcta ? "✅ " + j.resolucion : "🟨 EL VAR CORRIGE LA JUGADA"}</p>
                <p>${op.feedback}</p>
                <p><strong>Lectura del símbolo:</strong> ${j.explicacion}</p>
              </div>`;
            salida.scrollIntoView({ behavior: "smooth", block: "nearest" });
            api.gol("simbolo", "INTERPRETAR EL SÍMBOLO");
          }, 2100);
        });
      });
    }
  };

  /* =================================================================
     MINIJUEGO 4 — PREDICCIÓN DEL CURSO
     ================================================================= */
  const prediccion = {
    html() {
      const j = CONTENIDO.minijuegos.prediccion;
      return `
      <div class="juego" id="juegoPrediccion">
        <p class="juego-pregunta">${j.pregunta}</p>
        <div class="opciones">
          ${j.opciones.map((o, i) => `
            <button class="opcion" data-i="${i}">
              <span class="clave">${o.clave}</span>
              <span>${o.texto}</span>
            </button>`).join("")}
        </div>
        <p class="aviso"><span>🖐️</span> ${j.nota}</p>
        <div id="prediccionResultado"></div>
      </div>`;
    },

    init(cont, api) {
      const zona = cont.querySelector("#juegoPrediccion");
      if (!zona) return;
      const j = CONTENIDO.minijuegos.prediccion;
      const salida = cont.querySelector("#prediccionResultado");

      zona.querySelectorAll(".opcion").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = +btn.dataset.i;
          zona.querySelectorAll(".opcion").forEach(b => b.classList.remove("elegida", "correcta"));
          btn.classList.add("elegida", "correcta");
          Sonido.reproducir("varOk");
          salida.innerHTML = `
            <div class="resultado ok">
              <p class="resultado-titulo">OPCIÓN MÁS VOTADA: ${j.opciones[i].clave}</p>
              <p>Anotado. En la próxima pantalla revelamos el <strong>ANÁLISIS DEL DT</strong> y comparamos con lo que votó el curso.</p>
            </div>`;
        });
      });
    }
  };

  return { alineacion, entretiempo, varLiterario, prediccion };
})();
