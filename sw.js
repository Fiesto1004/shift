const key='shift-1',assets=['./','./index.html','./app.js','./manifest.webmanifest','./192.png','./512.png']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin!==location.origin||!assets.some(a=>new URL(a,location.href).pathname==u.pathname))return;e.respondWith(fetch(e.request).then(async r=>{if(r.ok&&!r.redirected)(await caches.open(key)).put(e.request,r.clone());return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))}
