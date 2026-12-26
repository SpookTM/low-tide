const V='lowtide-28a2fb1b',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lowtide-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* newest version when online, the saved one when not */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(new URL(e.request.url).origin===location.origin?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
