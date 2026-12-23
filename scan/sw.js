// Supaya halaman scan tetap bisa dibuka saat internet putus.
const NAMA='scan-absensi-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(NAMA).then(c=>c.addAll(['./','../logo.webp','https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('scan-absensi-')&&n!==NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(j=>{if(j.ok){const s=j.clone();e.waitUntil(caches.open(NAMA).then(c=>c.put('./',s)))}return j}).catch(()=>caches.match('./')));
 else if(r.url.includes('/jsqr@')||r.url.endsWith('/logo.webp'))e.respondWith(caches.match(r.url).then(j=>j||fetch(r)));
});
