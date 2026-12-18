const key='vr-optimizer-demo-3',base=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','manifest.webmanifest','180.png','192.png','512.png','qr.png','../vr/optimized/cockpit-1672.webp','../vr/optimized/cockpit-840.webp'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('simrealyser-demo-')||k.startsWith('vr-optimizer-demo-'))&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 let r=e.request
 if(r.method!=='GET'||(!r.url.startsWith(base)&&!['../vr/optimized/cockpit-1672.webp','../vr/optimized/cockpit-840.webp'].some(p=>r.url===new URL(p,base).href)))return
 e.respondWith(caches.open(key).then(c=>c.match(r.mode==='navigate'?base:r)).then(v=>v||fetch(r)))
}
