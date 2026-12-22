const prefix='eBunny:'+self.registration.scope+':',version=prefix+'6'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-safe.png','./bunny-skins.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
}
