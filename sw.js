/* Ponygest : service worker (n°241). L'application s'ouvre même sans réseau.
   - la page (index.html) : réseau d'abord, la dernière version reçue sert hors ligne ;
   - fichiers du site (icônes, avatars, données) : copie en cache, mise à jour en arrière-plan ;
   - bibliothèque Supabase et police : cache d'abord (adresses versionnées) ;
   - le reste (compte, IA, météo…) passe directement par le réseau, rien n'est mis en cache. */
const VERSION = "pg-v277";
const CORE = ["./", "./index.html", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
const LIBS = ["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.0"];
const LIB_HOSTS = ["cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE).catch(() => {});
    await Promise.all(LIBS.map(u => fetch(u, { mode: "cors" }).then(r => r.ok && c.put(u, r)).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function networkFirst(req) {
  const c = await caches.open(VERSION);
  try {
    const r = await fetch(req, { cache: "no-store" });
    if (r && r.ok) c.put("./index.html", r.clone());
    return r;
  } catch (err) {
    return (await c.match("./index.html")) || (await c.match("./")) || Response.error();
  }
}
async function staleWhileRevalidate(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req);
  const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
  return hit || (await net) || Response.error();
}
async function cacheFirst(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone());
  return r;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate" || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) { e.respondWith(networkFirst(req)); return; }
  if (url.origin === location.origin) { if (!/\/sw\.js$/.test(url.pathname)) e.respondWith(staleWhileRevalidate(req)); return; }
  if (LIB_HOSTS.includes(url.hostname)) { e.respondWith(cacheFirst(req)); return; }
});
