# CHAC MOOL — MUNDIAL LITERARIO

Juego web interactivo para exponer el cuento **«Chac Mool»**, de **Carlos Fuentes**
(publicado en *Los días enmascarados*, 1954), con formato de transmisión de Copa del Mundo.

Son 18 etapas, **8 momentos jugables** y un marcador que termina en **MÉXICO 4 – 0 LECTURA SUPERFICIAL**.
En pantalla hay poco texto a propósito: se ve un titular corto y el detalle solo aparece si tocan
la tarjeta. La explicación larga la hacen ustedes hablando.
A medida que avanza la historia, la transmisión se va deteriorando: entra lluvia, sube el agua,
aparece textura de piedra y las luces del estadio empiezan a fallar. Chac Mool se va apoderando
de la interfaz.

---

## 1. Cómo ejecutarlo

**Opción rápida (sin instalar nada):** hagan doble clic en `index.html`.
Funciona directamente desde el archivo, sin internet y sin servidor.

**Opción recomendada para exponer** (evita cualquier restricción del navegador):

```bash
# desde la carpeta del proyecto
python3 -m http.server 8000
# y abrir http://localhost:8000
```

No hay dependencias, ni backend, ni APIs externas. Todo el sonido está sintetizado
por código (Web Audio), así que no hay archivos que descargar.

### Controles

| Tecla / botón | Acción |
|---|---|
| `→` · `ESPACIO` · `CONTINUAR` | Avanzar |
| `←` · `ATRÁS` | Retroceder |
| `1` `2` `3` | Marcar una alternativa en los minijuegos |
| `P` | Modo presentador (notas privadas) |
| `M` · 🔊 | Sonido on/off (arranca siempre en silencio) |
| `F` · ⛶ | Pantalla completa (`ESC` para salir) |
| `R` · ⟲ | Reiniciar la exposición |
| `S` | Atajo del expositor: resuelve solo el juego de la etapa (alineación, narrador, agua, jugada) |
| `Inicio` / `Fin` | Ir a la portada / a la pantalla final |

**Nunca se queda atrapado:** el botón `CONTINUAR` y la tecla `→` funcionan siempre,
se responda o no un minijuego, y se responda bien o mal.

### Antes de exponer (2 minutos)

1. Abrir en pantalla completa (`F`) en el notebook ya conectado al proyector.
2. Activar el sonido con `M` (es necesario tocarlo una vez: los navegadores no dejan
   que el audio empiece solo).
3. Pegar el fragmento del cuento en la etapa 14 (ver punto 4 más abajo).
4. Activar el modo presentador con `P` si quieren ver las notas.

---

## 2. Qué se construyó

```
index.html            Estructura: capas de ambiente, marcador, escena, navegación
css/base.css          Variables, tipografía, HUD, barra inferior, modo compacto y responsive
css/broadcast.css     Componentes: rótulos, tarjetas revelables, cancha, fichas, arco
css/efectos.css       Estadio, lluvia, agua, piedra, grietas, anuncios de GOL, transiciones
js/contenido.js       ★ TODO EL TEXTO ACADÉMICO. Aquí se edita el contenido.
js/escenas.js         Las 18 etapas de la exposición
js/minijuegos.js      Los 8 momentos jugables
js/efectos.js         Lluvia en canvas, intensidad, cronómetro, anuncios
js/audio.js           Sonido sintetizado (silbato, gol, VAR, lluvia, ambiente)
js/fragmentos.js      Guarda en el navegador el fragmento del cuento que peguen
js/app.js             Motor: navegación, marcador, teclado, tarjetas revelables, ajuste a pantalla
herramientas/         Script que arma el archivo único (chac-mool-mundial.html)
GUION.md              Guion de apoyo para exponer, etapa por etapa
```

**Detalle técnico útil:** si una etapa no cabe en la pantalla (típico en notebooks de
1366×768), la aplicación la reduce automáticamente lo justo para que **no haya que
hacer scroll mientras se expone**.

---

## 3. Dónde aparece cada punto de la pauta

| Punto de la pauta | Etapa | Cómo aparece |
|---|---|---|
| País y contexto | **2. PREVIA** | Ficha de México + 4 tarjetas de contexto que se abren al tocarlas |
| Autor: biografía | **3. EL DT** | Ficha de Carlos Fuentes + tarjetas de trayectoria |
| Autor: obra y características | **3. EL DT** | Palmarés de 6 obras + tarjeta «su juego» |
| Título y síntesis | **4. LA FIGURA** | 4 tarjetas: la compra, el agua, la caída, qué es un chac mool real |
| Personajes | **5. ALINEACIÓN** | 🎮 **Juego 1**: arrastrar cada personaje a su puesto en la cancha |
| Tipo de narrador | **6. PITIDO INICIAL** | 🎮 **Juego 2**: mandar cada hecho a la voz que lo narra |
| Conflicto y ambiente | **6. PITIDO INICIAL** | Dos tarjetas revelables bajo el juego |
| **Tema principal** | **7. MINUTO 12** | Una frase grande + 3 tarjetas de evidencia |
| Interacción del público | **8. ENTRETIEMPO** | 🎮 **Juego 3**: pregunta de interpretación |
| **Problemática** | **9. MINUTO 58** | Una frase grande + 3 tarjetas |
| **Símbolo** | **10. EL SÍMBOLO** | 🎮 **Juego 4**: ordenar el recorrido del agua; el nivel sube en pantalla |
| **Recurso narrativo** | **10. EL SÍMBOLO** | Tarjeta «y todo se cuenta en un diario» |
| Análisis del símbolo | **11. VAR LITERARIO** | 🎮 **Juego 5**: VAR con animación de revisión |
| Predicción del curso | **12. MINUTO 74** | 🎮 **Juego 6**: votación a mano alzada |
| **Interpretación propia** | **13. MINUTO 78** | 🎮 **Juego 7**: armar la jugada del gol con 3 pruebas en orden |
| **Lectura en voz alta** | **14. JUGADA CLAVE** | Fragmento aislado + «por qué este fragmento» |
| Recomendación | **15. MINUTO 90** | Veredicto + 4 tarjetas de argumento |
| Repaso con el curso | **16. PENALES** | 🎮 **Juego 8**: tanda de 5 penales |
| Pregunta al curso | **17. CONFERENCIA** | Pregunta de interpretación a pantalla completa |
| Cierre visual | **18. FINAL** | Marcador 4–0 y frase de cierre |

### Los 4 goles

| Gol | Se consigue al… |
|---|---|
| ⚽ 1 — Comprender el contexto | Terminar la ficha del DT (etapa 4) |
| ⚽ 2 — Comprender el conflicto | Acertar el entretiempo (o al avanzar, etapa 9) |
| ⚽ 3 — Interpretar el símbolo | Resolver el VAR literario (o al avanzar, etapa 12) |
| ⚽ 4 — Interpretación propia | Armar la jugada del gol (o al avanzar, etapa 14) |

El marcador **siempre** termina 4–0: si el curso falla un minijuego, el gol se anota igual
al avanzar. El juego no castiga al público, solo celebra cuando acierta.

---

## 4. Lo que ustedes tienen que insertar

**Solo una cosa: el fragmento exacto del cuento para leer en voz alta.**

Este proyecto se construyó **sin el texto del cuento a la vista**, así que no hay
ninguna cita textual: habría sido inventarla. En la etapa 14 aparece el espacio marcado
`«[INSERTAR AQUÍ FRAGMENTO EXACTO DEL CUENTO]»`.

Dos formas de completarlo:

1. **Desde la presentación** (más fácil): en la etapa 14, botón `✎ PEGAR FRAGMENTO`,
   pegar el texto y `GUARDAR`. Queda guardado en ese navegador.
2. **En el código** (queda fijo para siempre): abrir `js/contenido.js`, buscar
   `fragmentos:` y reemplazar en el primer elemento:

```js
{
  id: "final",
  pendiente: false,                       // ← cambiar a false
  texto: "aquí va el texto exacto…",      // ← pegar el fragmento
  ...
}
```

El fragmento recomendado son **las últimas líneas del cuento**: cuando el compañero llega
con el cuerpo de Filiberto y le abre la puerta la figura vestida con bata de casa. Es el
momento en que lo fantástico deja de estar solo en el diario. Hay un segundo espacio de
reserva (`fragmentos[1]`) para la entrada del diario sobre la cañería y la humedad del sótano.

---

## 5. Qué conviene verificar con el cuento en la mano

Todo el contenido está separado en tres tipos, y en pantalla aparece etiquetado:

- 🟢 **HECHO DEL CUENTO** — ocurre literalmente en el relato.
- 🟡 **DATO VERIFICABLE** — dato externo (autor, historia, arqueología).
- 🔴 **INTERPRETACIÓN NUESTRA** — lectura del grupo, no del texto.

Antes de exponer, revisen contra su edición estos puntos concretos (todos son de memoria
del relato, no citas):

1. La **compra de la figura** y el lugar donde ocurre (etapa 4).
2. La **cañería rota** y la inundación del sótano (etapas 4, 8, 10).
3. Que Chac Mool use la **bata de casa** y las **lociones** de Filiberto, y su aspecto
   envejecido (etapas 11 y 13) — es la base de nuestra interpretación.
4. La **escena final**: quién abre la puerta y la orden de bajar el cuerpo al sótano (etapa 13).
5. La muerte de Filiberto **ahogado en Acapulco** (etapas 4 y 10).
6. El rol de **Pepe** (aparece en el diario discutiendo religión y mentalidad mexicana):
   si en su edición tiene otro peso, ajusten la tarjeta en `js/contenido.js`.

Los datos sobre Carlos Fuentes (1928–2012, boom latinoamericano, Premio Cervantes 1987,
Rómulo Gallegos 1977, Príncipe de Asturias 1994) y sobre la escultura chac mool
(figura reclinada, recipiente para ofrendas, Tula y Chichén Itzá, nombre acuñado por
Augustus Le Plongeon en el siglo XIX) son verificables en cualquier fuente.

---

## 6. Mejoras opcionales

- Reemplazar el nombre genérico del rival («LECTURA SUPERFICIAL») por algo propio del curso.
- Agregar una etapa de «suplentes» con personajes menores si su edición les da más peso.
- Grabar la lectura del fragmento y dejarla como respaldo si a alguien le da nervios leer.
- Si exponen en un proyector muy grande, subir un punto el tamaño base en `css/base.css`
  (variable de tipografía en `.panel p`).

---

*Proyecto escolar. El cuento «Chac Mool» pertenece a Carlos Fuentes; aquí no se reproduce
su texto: el fragmento para la lectura lo aporta el grupo desde su propia edición.*
