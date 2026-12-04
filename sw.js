const C='glowcore-v12';
const A=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','logo.svg'];
const CACHE_HOSTS=['fonts.googleapis.com','fonts.gstatic.com','www.gstatic.com'];
// v12: ajuste visual sin cambio de versión -> se aplica solo (skipWaiting). Quitar en la próxima versión.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const same=u.origin===self.location.origin;if(!same&&!CACHE_HOSTS.includes(u.hostname))return;
 if(same&&/firebase-config\.json|recordatorios\.ics/.test(u.pathname)){e.respondWith(fetch(r).catch(()=>caches.match(r)));return}
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x})))});
