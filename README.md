# Planificador de básquet

Herramienta para entrenadores de básquetbol: pizarra táctica con pasos animados, biblioteca de jugadas y ejercicios, y planificador de clases con modo cancha. Pensada para tablet, con el dedo o con lápiz.

**App:** https://marcoo09.github.io/planificador-basquet/

## Cancha
Arriba de la pizarra elegís **Media**, **Completa** (vertical, con un aro arriba y otro abajo) o **Ambas** (la cancha completa y una media cancha a la vez, como una pizarra PlayMaker), y el estilo **Pizarra** (negra con líneas blancas) o **Madera**.

## Modos de la pizarra
- **Jugada**: cortes, pases, botes, bloqueos y tiros desde cada jugador, en pasos que se animan.
- **Libre**: lápiz y flecha a mano alzada (negro, rojo o blanco), atacantes, defensores y balón con un toque donde los quieras, goma que borra lo que toca y botón Borrar que deja la pizarra vacía con un toque (se puede deshacer).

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
Se detecta por `pointerType === 'pen'`. Con lápiz hay rechazo de palma y, por defecto, el lápiz dibuja y el dedo solo mueve fichas (se cambia desde el panel).
