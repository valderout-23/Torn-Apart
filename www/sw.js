/* Torn Apart service worker: app shell + CDN libraries cached for offline play.
   Bump VERSION when you replace index.html so installed copies update. */
const VERSION = 'torn-apart-v36';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
const T = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const CDN = [
  T + 'build/three.module.js',
  ...['EffectComposer', 'OutputPass', 'RenderPass', 'ShaderPass', 'UnrealBloomPass', 'Pass', 'MaskPass'].map(n => T + 'examples/jsm/postprocessing/' + n + '.js'),
  ...['CopyShader', 'LuminosityHighPassShader', 'OutputShader'].map(n => T + 'examples/jsm/shaders/' + n + '.js'),
  T + 'examples/jsm/utils/BufferGeometryUtils.js',
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    await Promise.allSettled(CDN.map(async u => { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await c.put(u, r); }));   // a CDN hiccup must not block install
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k); await self.clients.claim(); })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url)) return;
  const url = new URL(req.url), same = url.origin === location.origin;
  if (!same && !/(cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) return;   // leave multiplayer signalling etc. alone
  if (same && (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/'))) {
    // network first so a new version of the game arrives, cache as the offline fallback
    e.respondWith((async () => {
      try { const r = await fetch(req); const c = await caches.open(VERSION); c.put(req, r.clone()); return r; }
      catch (_) { return (await caches.match(req, { ignoreSearch: true })) || (await caches.match('index.html')) || (await caches.match('./')); }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await caches.match(req); if (hit) return hit;
    const r = await fetch(req);
    if (r && (r.ok || r.type === 'opaque')) { const c = await caches.open(VERSION); c.put(req, r.clone()); }
    return r;
  })());
});
