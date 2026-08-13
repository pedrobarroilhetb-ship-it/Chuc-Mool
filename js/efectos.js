/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   efectos.js · atmósfera: lluvia, intensidad, anuncios, cronómetro
   ===================================================================== */

const Efectos = (() => {
  const cuerpo = document.body;
  const canvas = document.getElementById("lluvia");
  const ctx = canvas.getContext("2d");
  const elAnuncio = document.getElementById("anuncio");
  const elWipe = document.getElementById("wipe");
  const elReloj = document.getElementById("reloj");

  let intensidad = 0;
  let gotas = [];
  let animando = false;
  let relojActual = 0;
  let relojTimer = null;
  let anuncioTimer = null;

  /* ---------- lluvia ------------------------------------------------ */
  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function crearGota() {
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight,
      largo: 8 + Math.random() * 22,
      vel: 6 + Math.random() * 12,
      grosor: Math.random() < 0.8 ? 1 : 1.6,
      alfa: 0.12 + Math.random() * 0.35
    };
  }

  function ajustarGotas() {
    const objetivo = Math.round(intensidad * 190);
    while (gotas.length < objetivo) gotas.push(crearGota());
    if (gotas.length > objetivo) gotas.length = objetivo;
    if (objetivo > 0 && !animando) {
      animando = true;
      requestAnimationFrame(dibujar);
    }
  }

  function dibujar() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!gotas.length) { animando = false; return; }
    ctx.lineCap = "round";
    for (const g of gotas) {
      ctx.strokeStyle = `rgba(170,215,235,${g.alfa * (0.4 + intensidad * 0.6)})`;
      ctx.lineWidth = g.grosor;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x - 1.5, g.y + g.largo);
      ctx.stroke();
      g.y += g.vel;
      g.x -= 0.5;
      if (g.y > window.innerHeight) {
        Object.assign(g, crearGota(), { y: -20 });
      }
    }
    requestAnimationFrame(dibujar);
  }

  /* ---------- intensidad (avance de Chac Mool) ---------------------- */
  function setIntensidad(valor) {
    intensidad = Math.max(0, Math.min(1, valor));
    cuerpo.style.setProperty("--i", intensidad.toFixed(3));
    cuerpo.dataset.intensidad =
      intensidad < 0.25 ? "baja" : intensidad < 0.62 ? "media" : "alta";
    cuerpo.classList.toggle("inquietante", intensidad >= 0.5);
    ajustarGotas();
    Sonido.ambiente(intensidad);
  }

  /* ---------- anuncios grandes (GOL, TARJETA, VAR) ------------------ */
  function anuncio(titulo, subtitulo = "", clase = "", duracion = 1900) {
    clearTimeout(anuncioTimer);
    elAnuncio.innerHTML =
      `<div class="anuncio-caja ${clase}"><h2>${titulo}</h2>${subtitulo ? `<p>${subtitulo}</p>` : ""}</div>`;
    elAnuncio.classList.add("visible");
    anuncioTimer = setTimeout(() => elAnuncio.classList.remove("visible"), duracion);
  }

  // Un anuncio pertenece a la escena que lo disparó: al cambiar de etapa
  // se retira, para que nunca tape una pantalla nueva (sobre todo la lectura).
  function limpiarAnuncio() {
    clearTimeout(anuncioTimer);
    elAnuncio.classList.remove("visible");
  }

  /* ---------- transición de transmisión ----------------------------- */
  function wipe() {
    elWipe.classList.remove("corriendo");
    void elWipe.offsetWidth;   // reinicia la animación
    elWipe.classList.add("corriendo");
  }

  /* ---------- cronómetro del partido -------------------------------- */
  function reloj(minuto) {
    clearInterval(relojTimer);
    const destino = Math.max(0, minuto | 0);
    if (destino === relojActual) { pintarReloj(); return; }
    const paso = destino > relojActual ? 1 : -1;
    relojTimer = setInterval(() => {
      relojActual += paso;
      pintarReloj();
      if (relojActual === destino) clearInterval(relojTimer);
    }, Math.max(14, 340 / Math.abs(destino - relojActual || 1)));
  }

  function pintarReloj() {
    elReloj.textContent = String(relojActual).padStart(2, "0");
  }

  /* ---------- inicio ------------------------------------------------ */
  redimensionar();
  window.addEventListener("resize", () => { redimensionar(); });

  return {
    setIntensidad, anuncio, limpiarAnuncio, wipe, reloj,
    get intensidad() { return intensidad; }
  };
})();
