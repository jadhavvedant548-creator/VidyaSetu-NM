const CACHE='vidyasetu-nm-heading-refinement-1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vidyasetu-nm-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
if(r.mode==='navigate'){e.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-store'});if(response.ok&&response.headers.get('content-type')?.includes('text/html')&&(u.pathname===new URL('./',self.location.href).pathname||u.pathname===new URL('./index.html',self.location.href).pathname)){const c=await caches.open(CACHE);await c.put('./index.html',response.clone());}return response}catch{return (await caches.open(CACHE)).match('./index.html')}})());return;}
if(FILES.slice(2).some(x=>new URL(x,self.location.href).href===u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(hit=>hit||fetch(r)));});
