// Genera la versión PWA (instalable y offline) a partir de index.html.
// Uso: node build-pwa.mjs   → crea/actualiza la carpeta ./docs (la que publica GitHub Pages)
// Los íconos se generan con `sharp` si está instalado (npm i sharp); si no, se conservan los existentes.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'docs');
fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true });

// 1) index.html + etiquetas de PWA + registro del service worker
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ANCHOR = '<meta name="theme-color" content="#1f4fa3">';
if (!html.includes(ANCHOR)) throw new Error('No encontré la etiqueta theme-color en index.html');
html = html.replace(ANCHOR, ANCHOR + '\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<meta name="apple-mobile-web-app-title" content="Básquet">');
// el último </body> es el del documento (hay otro dentro del texto de la hoja imprimible)
const END = html.lastIndexOf('</body>');
html = html.slice(0, END) + "<script>if ('serviceWorker' in navigator && !window.claude) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));</script>\n" + html.slice(END);
fs.writeFileSync(path.join(OUT, 'index.html'), html);

// 2) manifest
const manifest = {
  name: 'Planificador de básquet',
  short_name: 'Básquet',
  description: 'Pizarra táctica, jugadas, ejercicios y clases para entrenadores de básquetbol.',
  lang: 'es',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'any',
  background_color: '#1f4fa3',
  theme_color: '#1f4fa3',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
};
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));

// 3) service worker (la versión del caché cambia con cada build)
const version = crypto.createHash('sha1').update(html).digest('hex').slice(0, 10);
const sw = `// Service worker del Planificador de básquet (versión ${version})
const CACHE = 'pb-${version}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Página: primero la red (para recibir versiones nuevas), y si no hay conexión, la copia guardada.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Archivos propios y fuentes: copia guardada al instante y actualización en segundo plano.
  if (url.origin === location.origin || /(^|\\.)fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
`;
fs.writeFileSync(path.join(OUT, 'sw.js'), sw);

// 4) íconos
const icon = (scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#1f4fa3"/><g transform="translate(256 256) scale(${scale}) translate(-16 -16)"><circle cx="16" cy="16" r="14" fill="#f2730a" stroke="#ffffff" stroke-width="0.9"/><path d="M2.5 16h27M16 2.5v27M6.5 6.5c4.6 4.4 4.6 14.6 0 19M25.5 6.5c-4.6 4.4-4.6 14.6 0 19" fill="none" stroke="#2a1405" stroke-width="1.1" stroke-linecap="round"/></g></svg>`;
let sharp = null;
for (const spec of ['sharp', '/opt/npm-tools/node_modules/sharp/dist/index.cjs']) {
  try { sharp = (await import(spec)).default; break; } catch (_) { /* probar el siguiente */ }
}
if (sharp) {
  const jobs = [['icon-192.png', 192, 13], ['icon-512.png', 512, 13], ['icon-maskable-512.png', 512, 10.7], ['apple-touch-icon.png', 180, 12]];
  for (const [name, size, scale] of jobs) await sharp(Buffer.from(icon(scale))).resize(size, size).png().toFile(path.join(OUT, 'icons', name));
  fs.writeFileSync(path.join(OUT, 'icons', 'icon.svg'), icon(13));
} else {
  console.warn('sharp no está instalado: se conservan los íconos existentes en docs/icons');
}

// 5) GitHub Pages: sin procesamiento de Jekyll
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

// 6) README
fs.writeFileSync(path.join(OUT, 'README.md'), `# Planificador de básquet (PWA)

Archivos estáticos listos para servir por HTTPS: GitHub Pages, Netlify, Vercel, Cloudflare Pages o tu propio servidor.
El service worker necesita HTTPS (o \`localhost\`) para funcionar.

- \`index.html\`: la app completa, sin dependencias. Solo carga la fuente Barlow de Google Fonts, con respaldo en las fuentes del sistema.
- \`manifest.webmanifest\`: nombre, colores, íconos y modo pantalla completa.
- \`sw.js\`: funciona sin conexión después de la primera visita (versión ${version}).
- \`icons/\`: 180 px para iPad/iPhone, 192 y 512 px, y 512 px «maskable» para Android.

## Instalar en la tablet
- iPad (Safari): Compartir › Agregar a pantalla de inicio.
- Android (Chrome): menú › Instalar app.

## Datos
Fuera de Claude, todo se guarda en el almacenamiento local del navegador de ese dispositivo.
Con «Datos › Descargar copia» respaldás o pasás todo a otro dispositivo, y del otro lado usás «Importar copia».

## Código
- El guardado pasa por \`Store\`: usa la base de datos de Claude cuando existe \`window.claude\` y \`localStorage\` cuando no.
  Para Capacitor o un backend propio, reemplazá \`useLocal\`/\`saveLocal\` o sumá otro modo.
- Las descargas pasan por \`saveFile()\`.
- El lápiz se detecta por \`pointerType === 'pen'\`: hay rechazo de palma y, si querés, el dedo solo mueve fichas.
- Para publicar una versión nueva: \`node build-pwa.mjs\` (cambia la versión del caché).
`);

console.log('PWA generada en', OUT, '· versión', version, sharp ? '· íconos ok' : '· sin sharp');
