const C='belajar-air-3d-3',F=['/','/app.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),k=e.request.mode==='navigate'?'/':u.origin===location.origin&&u.pathname==='/app.js'?'/app.js':0;if(!k)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,q)))}return r}).catch(()=>caches.match(k)))});
