const V='tm-v1';
const SHELL=['./','index.html','lib/leaflet.js','lib/leaflet.css','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='tm-tiles').map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(u.origin!==location.origin) return;
  // encrypted tiles: cache-first (safe to cache, unreadable without the password)
  if(u.pathname.includes('/t/')){
    e.respondWith(caches.open('tm-tiles').then(async c=>{const hit=await c.match(e.request); if(hit) return hit;
      const r=await fetch(e.request); if(r.ok) c.put(e.request,r.clone()); return r;}));
    return;
  }
  // everything else (shell, key.json, data.bin): network-first, fall back to cache
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request)));
});
