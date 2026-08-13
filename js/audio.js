/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   audio.js · sonido sintetizado con Web Audio API.
   No usa archivos externos: funciona sin internet y sin descargas.
   Arranca SIEMPRE en silencio. Solo suena si el usuario lo activa.
   ===================================================================== */

const Sonido = (() => {
  let ctx = null;
  let master = null;
  let capaEstadio = null;   // murmullo de público
  let capaLluvia = null;    // lluvia (crece con la intensidad)
  let gananciaEstadio, gananciaLluvia;
  let activo = false;
  let intensidad = 0;

  /* --- utilidades ------------------------------------------------- */
  function bufferRuido(segundos = 2, tipo = "blanco") {
    const largo = ctx.sampleRate * segundos;
    const buffer = ctx.createBuffer(1, largo, ctx.sampleRate);
    const datos = buffer.getChannelData(0);
    let ultimo = 0;
    for (let i = 0; i < largo; i++) {
      const blanco = Math.random() * 2 - 1;
      if (tipo === "marron") {
        ultimo = (ultimo + 0.02 * blanco) / 1.02;
        datos[i] = ultimo * 3.2;
      } else {
        datos[i] = blanco;
      }
    }
    return buffer;
  }

  function fuenteLoop(buffer, filtro, frecuencia, ganancia) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const bq = ctx.createBiquadFilter();
    bq.type = filtro;
    bq.frequency.value = frecuencia;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(bq).connect(g).connect(master);
    src.start();
    return { src, g, ganancia };
  }

  function iniciar() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const marron = bufferRuido(3, "marron");
    const blanco = bufferRuido(2, "blanco");

    capaEstadio = fuenteLoop(marron, "lowpass", 700, 0.16);
    gananciaEstadio = capaEstadio.g;

    capaLluvia = fuenteLoop(blanco, "highpass", 1400, 0.10);
    gananciaLluvia = capaLluvia.g;

    aplicarAmbiente();
  }

  function aplicarAmbiente() {
    if (!ctx) return;
    const t = ctx.currentTime;
    gananciaEstadio.gain.linearRampToValueAtTime(0.16 * (1 - intensidad * 0.75), t + 1.5);
    gananciaLluvia.gain.linearRampToValueAtTime(0.11 * intensidad, t + 1.5);
  }

  /* --- efectos puntuales ------------------------------------------ */
  function tono(frec, dur, tipo = "sine", vol = 0.25, deslizA = null) {
    if (!ctx || !activo) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tipo;
    const t = ctx.currentTime;
    o.frequency.setValueAtTime(frec, t);
    if (deslizA) o.frequency.exponentialRampToValueAtTime(deslizA, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function golpeRuido(dur, frecFiltro, vol, tipoFiltro = "bandpass") {
    if (!ctx || !activo) return;
    const src = ctx.createBufferSource();
    src.buffer = bufferRuido(Math.max(dur, 0.3), "blanco");
    const bq = ctx.createBiquadFilter();
    bq.type = tipoFiltro;
    bq.frequency.value = frecFiltro;
    bq.Q.value = 1.2;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bq).connect(g).connect(master);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  const efectos = {
    silbato() {
      tono(2350, 0.42, "sine", 0.22);
      tono(2480, 0.42, "sine", 0.16);
      golpeRuido(0.4, 2400, 0.12);
    },
    gol() {
      golpeRuido(1.8, 900, 0.3, "lowpass");
      [0, 0.12, 0.24].forEach((d, i) => {
        setTimeout(() => tono([392, 523, 659][i], 0.6, "sawtooth", 0.12), d * 1000);
      });
    },
    tarjeta() {
      tono(180, 0.28, "square", 0.13);
      setTimeout(() => tono(150, 0.3, "square", 0.11), 140);
    },
    varBeep() {
      [0, 0.22, 0.44].forEach(d => setTimeout(() => tono(880, 0.12, "square", 0.1), d * 1000));
    },
    varOk() {
      tono(660, 0.18, "square", 0.12);
      setTimeout(() => tono(990, 0.35, "square", 0.12), 170);
    },
    transicion() {
      tono(140, 1.1, "sine", 0.2, 42);
      golpeRuido(0.7, 600, 0.14, "highpass");
    },
    gota() {
      tono(1500, 0.16, "sine", 0.09, 380);
    },
    piedra() {
      tono(70, 1.6, "sine", 0.22, 30);
      golpeRuido(1.2, 260, 0.14, "lowpass");
    }
  };

  /* --- API --------------------------------------------------------- */
  return {
    get activo() { return activo; },

    alternar() {
      iniciar();
      if (!ctx) return false;
      if (ctx.state === "suspended") ctx.resume();
      activo = !activo;
      master.gain.linearRampToValueAtTime(activo ? 0.85 : 0, ctx.currentTime + 0.4);
      return activo;
    },

    reproducir(nombre) {
      if (!activo || !efectos[nombre]) return;
      try { efectos[nombre](); } catch (e) { /* silencio a prueba de fallos */ }
    },

    ambiente(valor) {
      intensidad = Math.max(0, Math.min(1, valor));
      aplicarAmbiente();
    }
  };
})();
