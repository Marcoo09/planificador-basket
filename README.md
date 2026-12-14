# Planificador de básquet

Herramienta para entrenadores de básquetbol: pizarra táctica con pasos animados, biblioteca de jugadas y ejercicios, planificador de clases con modo cancha, y plantel con estadísticas de partidos y trabajo individual. Pensada para tablet, con el dedo o con lápiz.

**App:** https://marcoo09.github.io/planificador-basket/

## Pizarra
La cancha ocupa toda la pantalla y los controles flotan encima: herramientas a la izquierda (abajo con la tablet vertical), y a la derecha el tipo de cancha, los pasos y el botón **Detalles**. La cancha se agranda sola hasta el espacio libre que dejan los controles, así nunca queda tapada. **Detalles** abre un cajón con el nombre, las notas, el estilo y los botones de guardar; cerrado, la cancha queda más grande.

En **pantalla completa** queda solo la barra de herramientas (atacante, defensor, balón, lápiz, color, goma, Borrar) y, en una esquina, **Deshacer**, **Pasos**, **Salir** y **Completa / Media**. La barra de pasos arranca oculta: «Pasos» la muestra para reproducir o agregar pasos. La explicación de cada paso aparece como subtítulo.

En pantalla completa se ve **una sola cancha a la vez**, ocupando toda la pantalla. Deslizando con dos dedos a los costados (o con Completa / Media, o con el trackpad en la compu) pasás de la cancha completa a la media cancha y vuelta. Cada cancha guarda su propio dibujo: si la pizarra tenía una sola cancha, pasa a «Ambas» sin perder nada. Con un dedo o con el lápiz se sigue dibujando normal, y una mano apoyada mientras dibujás no cambia de cancha.

## Cancha
Elegís **Media**, **Completa** (vertical, con un aro arriba y otro abajo) o **Ambas** (la cancha completa y una media cancha a la vez, como una pizarra PlayMaker). El estilo **Pizarra** (negra con líneas blancas) o **Madera** se cambia en Detalles.

## Modos de la pizarra
- **Jugada**: cortes, pases, botes, bloqueos y tiros desde cada jugador, en pasos que se animan.
- **Libre**: lápiz y flecha a mano alzada (negro, rojo o blanco), atacantes, defensores y balón con un toque donde los quieras, goma que borra lo que toca y botón Borrar que deja la pizarra vacía con un toque (se puede deshacer).

## Plantel
- **Jugadores:** nombre, número, posición y notas. «Agregar varios» carga el plantel entero pegando una lista («7 Juan Pérez» por línea).
- **Partidos:** rival, fecha, condición, competencia y resultado, con la planilla de cada jugador: MIN, PTS, tiros de 2, triples y libres (convertidos e intentados), rebotes ofensivos y defensivos, asistencias, recuperos, pérdidas, tapones y faltas. PTS y REB se completan solos si cargás tiros o rebotes, y avisa si un jugador tiene más convertidos que intentados.
- **Cargar la planilla:** a mano en la grilla, **pegando la tabla** copiada de Excel, Google Sheets o una web (reconoce títulos en español o en inglés, formatos como `4/9` o `28:30` y jugadores por número o nombre; los que no están en el plantel se agregan), o **importando un CSV** (también los de Excel en español, con punto y coma y acentos). «Plantilla CSV» descarga una planilla con tu plantel para completar.
- **Estadísticas:** resumen del equipo (partidos ganados y perdidos, puntos a favor y en contra, máximo anotador) y tabla de promedios o totales por jugador, ordenable, con porcentajes de tiro y valoración. Se descarga en CSV.
- **Ficha del jugador:** sus promedios y porcentajes, gráfico de puntos por partido y partido a partido.
- **Trabajo individual:** tareas por jugador con área (tiro, manejo, defensa…), un ejercicio de la libreta vinculado, consignas, objetivo, frecuencia, estado y registro de avances. Hay ideas para empezar y una hoja para imprimir o mandarle al jugador.

## Instalar en la tablet
- iPad: abrí el link en Safari › Compartir › Agregar a pantalla de inicio.
- Android: abrí el link en Chrome › menú › Instalar app.

Después de la primera visita funciona sin conexión.

## Estructura
- `index.html`: la app completa en un solo archivo, sin dependencias. Es la misma que corre como artifact en Claude.
- `build-pwa.mjs`: genera `docs/` (lo que publica GitHub Pages) con manifest, service worker e íconos.
- `docs/`: el sitio publicado.

## Actualizar
1. Editá `index.html`.
2. Corré `node build-pwa.mjs` (para regenerar los íconos hace falta `npm i sharp`).
3. Hacé commit y push: GitHub Pages publica `docs/` en uno o dos minutos y el service worker toma la versión nueva en la siguiente visita con conexión.

## Datos
Fuera de Claude los datos se guardan en el dispositivo (localStorage). Desde «Datos» descargás una copia de seguridad en JSON y la importás en otro dispositivo.

## Lápiz
Se detecta por `pointerType === 'pen'`. Con lápiz hay rechazo de palma y, por defecto, el lápiz dibuja y el dedo solo mueve fichas (se cambia en Detalles).
