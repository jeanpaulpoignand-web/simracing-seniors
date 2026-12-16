const key='simrealyser-demo-1',base=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','manifest.webmanifest','180.png','192.png','512.png','qr.png','../vr/cockpit.jpg'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('simrealyser-demo-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 let r=e.request
 if(r.method!=='GET'||(!r.url.startsWith(base)&&r.url!==new URL('../vr/cockpit.jpg',base).href))return
 e.respondWith(caches.open(key).then(c=>c.match(r.mode==='navigate'?base:r)).then(v=>v||fetch(r)))
}
