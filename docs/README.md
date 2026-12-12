# Planificador de básquet (PWA)

Archivos estáticos listos para servir por HTTPS: GitHub Pages, Netlify, Vercel, Cloudflare Pages o tu propio servidor.
El service worker necesita HTTPS (o `localhost`) para funcionar.

- `index.html`: la app completa, sin dependencias. Solo carga la fuente Barlow de Google Fonts, con respaldo en las fuentes del sistema.
- `manifest.webmanifest`: nombre, colores, íconos y modo pantalla completa.
- `sw.js`: funciona sin conexión después de la primera visita (versión 874d8d25ab).
- `icons/`: 180 px para iPad/iPhone, 192 y 512 px, y 512 px «maskable» para Android.

## Instalar en la tablet
- iPad (Safari): Compartir › Agregar a pantalla de inicio.
- Android (Chrome): menú › Instalar app.

## Datos
Fuera de Claude, todo se guarda en el almacenamiento local del navegador de ese dispositivo.
Con «Datos › Descargar copia» respaldás o pasás todo a otro dispositivo, y del otro lado usás «Importar copia».

## Código
- El guardado pasa por `Store`: usa la base de datos de Claude cuando existe `window.claude` y `localStorage` cuando no.
  Para Capacitor o un backend propio, reemplazá `useLocal`/`saveLocal` o sumá otro modo.
- Las descargas pasan por `saveFile()`.
- El lápiz se detecta por `pointerType === 'pen'`: hay rechazo de palma y, si querés, el dedo solo mueve fichas.
- Para publicar una versión nueva: `node build-pwa.mjs` (cambia la versión del caché).
