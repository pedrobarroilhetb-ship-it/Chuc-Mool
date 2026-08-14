/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   app.js · motor de la exposición: navegación, marcador y controles
   ===================================================================== */

(() => {
  /* ---------- referencias del DOM ----------------------------------- */
  const elEscena     = document.getElementById("escena");
  const elEscenario  = document.getElementById("escenario");
  const elProgreso   = document.getElementById("progreso");
  const elFase       = document.getElementById("faseActual");
  const elContador   = document.getElementById("contador");
  const btnAtras     = document.getElementById("btnAtras");
  const btnSiguiente = document.getElementById("btnSiguiente");
  const btnSonido    = document.getElementById("btnSonido");
  const btnPresentador = document.getElementById("btnPresentador");
  const btnPantalla  = document.getElementById("btnPantalla");
  const btnReiniciar = document.getElementById("btnReiniciar");
  const panelPresentador = document.getElementById("presentador");
  const pActual      = document.getElementById("pActual");
  const pSiguiente   = document.getElementById("pSiguiente");
  const pNota        = document.getElementById("pNota");
  const golesLocal   = document.getElementById("golesLocal");

  /* ---------- estado ------------------------------------------------ */
  const TOTAL = Escenas.length;
  let indice = 0;
  let anotados = new Set();
  let renderizando = false;

  /* ---------- marcador ---------------------------------------------- */
  function gol(id, etiqueta) {
    if (anotados.has(id)) return;
    anotados.add(id);
    golesLocal.textContent = anotados.size;
    golesLocal.classList.add("pulso");
    setTimeout(() => golesLocal.classList.remove("pulso"), 700);
    Efectos.anuncio("GOL DE MÉXICO", `⚽ ${etiqueta || ""}`, "", 1600);
    Sonido.reproducir("gol");
  }

  /* ---------- API que reciben las escenas y los minijuegos ---------- */
  const api = {
    siguiente: () => mover(1),
    anterior: () => mover(-1),
    ir: i => pintar(i),
    gol,
    goles: () => anotados.size,
    reiniciar: () => reiniciar(true)
  };

  /* ---------- ajuste automático a la pantalla -----------------------
     Si una etapa no cabe (típico en notebooks de 768px de alto), se
     reduce apenas lo necesario para que NUNCA haya que hacer scroll
     mientras se expone. En pantallas chicas (celular) se deja scrollear.
     ------------------------------------------------------------------ */
  function ajustarEscala() {
    elEscena.style.transform = "";
    elEscena.style.marginTop = "";
    elEscena.style.marginBottom = "";
    if (window.innerWidth < 780) return;

    // El exceso real lo da el propio contenedor (incluye márgenes).
    const exceso = elEscenario.scrollHeight - elEscenario.clientHeight;
    if (exceso <= 1) return;

    const alto = elEscena.getBoundingClientRect().height;
    if (!alto) return;
    const escala = Math.max((alto - exceso) / alto - 0.008, 0.8);
    elEscena.style.transform = `scale(${escala.toFixed(4)})`;
    elEscena.style.marginTop = "0";
    elEscena.style.marginBottom = `${-Math.ceil(alto * (1 - escala))}px`;
  }

  /* ---------- barra de progreso ------------------------------------- */
  function construirProgreso() {
    elProgreso.innerHTML = Escenas.map(() => "<span></span>").join("");
  }

  function pintarProgreso() {
    [...elProgreso.children].forEach((s, i) => {
      s.className = i === indice ? "actual" : i < indice ? "vista" : "";
    });
    elProgreso.setAttribute("aria-valuenow", indice + 1);
    elProgreso.setAttribute("aria-valuemax", TOTAL);
  }

  /* ---------- render de una escena ---------------------------------- */
  function pintar(i, conTransicion = true) {
    if (renderizando) return;
    indice = Math.max(0, Math.min(TOTAL - 1, i));
    const escena = Escenas[indice];

    Efectos.limpiarAnuncio();
    if (conTransicion) { Efectos.wipe(); Sonido.reproducir("transicion"); }

    renderizando = true;
    elEscena.innerHTML = `<div class="escena-int">${escena.html()}</div>`;
    if (typeof escena.init === "function") escena.init(elEscena, api);
    elEscenario.scrollTop = 0;
    renderizando = false;

    ajustarEscala();

    // Goles garantizados: cada etapa del análisis suma su gol al llegar.
    if (typeof escena.alEntrar === "function") escena.alEntrar(api);

    Efectos.setIntensidad(escena.intensidad);
    Efectos.reloj(escena.minuto);

    elFase.textContent = escena.fase;
    elContador.textContent = `${indice + 1} / ${TOTAL}`;
    btnAtras.disabled = indice === 0;
    btnSiguiente.textContent = indice === TOTAL - 1 ? "⟲ REINICIAR" : "CONTINUAR ›";
    pintarProgreso();
    actualizarPresentador();
  }

  function mover(paso) {
    if (paso > 0 && indice === TOTAL - 1) { reiniciar(true); return; }
    pintar(indice + paso);
  }

  function reiniciar(sinPreguntar = false) {
    if (!sinPreguntar && !confirm("¿Reiniciar la exposición desde la portada?")) return;
    anotados = new Set();
    golesLocal.textContent = "0";
    pintar(0);
  }

  /* ---------- modo presentador -------------------------------------- */
  function actualizarPresentador() {
    const actual = Escenas[indice];
    const proxima = Escenas[indice + 1];
    pActual.textContent = `${indice + 1}. ${actual.titulo}`;
    pSiguiente.textContent = proxima ? `${indice + 2}. ${proxima.titulo}` : "— fin de la exposición —";
    pNota.textContent = CONTENIDO.notas[actual.id] || "—";
  }

  function alternarPresentador() {
    panelPresentador.hidden = !panelPresentador.hidden;
    btnPresentador.classList.toggle("activo", !panelPresentador.hidden);
  }

  /* ---------- pantalla completa -------------------------------------- */
  function alternarPantalla() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
  }
  document.addEventListener("fullscreenchange", () => {
    btnPantalla.classList.toggle("activo", !!document.fullscreenElement);
  });

  /* ---------- sonido -------------------------------------------------- */
  btnSonido.addEventListener("click", () => {
    const activo = Sonido.alternar();
    btnSonido.textContent = activo ? "🔊" : "🔇";
    btnSonido.classList.toggle("activo", activo);
    if (activo) Sonido.reproducir("silbato");
  });

  /* ---------- botones -------------------------------------------------- */
  btnSiguiente.addEventListener("click", () => mover(1));
  btnAtras.addEventListener("click", () => mover(-1));
  btnPresentador.addEventListener("click", alternarPresentador);
  btnPantalla.addEventListener("click", alternarPantalla);
  btnReiniciar.addEventListener("click", () => reiniciar(false));
  document.getElementById("cerrarPresentador").addEventListener("click", alternarPresentador);

  /* ---------- teclado --------------------------------------------------- */
  document.addEventListener("keydown", e => {
    if (/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;

    // Si el foco está en un botón del juego, ESPACIO lo activa (no avanza).
    const enBotonDeJuego = e.target.tagName === "BUTTON" && elEscena.contains(e.target);

    switch (e.key) {
      case " ": case "Spacebar":
        if (enBotonDeJuego) return;
        e.preventDefault(); mover(1); break;
      case "ArrowRight": case "PageDown":
        e.preventDefault(); mover(1); break;
      case "ArrowLeft": case "PageUp":
        e.preventDefault(); mover(-1); break;
      case "Home":
        e.preventDefault(); pintar(0); break;
      case "End":
        e.preventDefault(); pintar(TOTAL - 1); break;
      case "p": case "P":
        alternarPresentador(); break;
      case "m": case "M":
        btnSonido.click(); break;
      case "f": case "F":
        alternarPantalla(); break;
      case "r": case "R":
        reiniciar(false); break;
      case "s": case "S": {
        // Atajo del expositor: resuelve el minijuego actual si lo permite.
        const escena = Escenas[indice];
        if (typeof escena.resolver === "function") escena.resolver(elEscena);
        break;
      }
      case "1": case "2": case "3": case "4": {
        const opciones = elEscena.querySelectorAll(".opcion:not(:disabled)");
        const op = opciones[+e.key - 1];
        if (op) op.click();
        break;
      }
    }
  });

  /* ---------- tarjetas que se abren al tocarlas --------------------------
     En pantalla se ve solo el titular; el detalle se despliega aquí.
     ------------------------------------------------------------------ */
  elEscena.addEventListener("click", e => {
    const tarjeta = e.target.closest("[data-revelar]");
    if (!tarjeta) return;
    tarjeta.classList.toggle("abierta");
    Sonido.reproducir("gota");
    reajustar();
  });

  /* ---------- reajuste ante cambios de contenido o de ventana ------------ */
  let temporizadorAjuste = null;
  const reajustar = () => {
    clearTimeout(temporizadorAjuste);
    temporizadorAjuste = setTimeout(ajustarEscala, 120);
  };
  new MutationObserver(reajustar).observe(elEscena, { childList: true, subtree: true });
  window.addEventListener("resize", reajustar);

  /* ---------- arranque --------------------------------------------------- */
  construirProgreso();
  pintar(0, false);
  elEscenario.focus();
})();
