/* Interview Lab V1.4 - network first for HTML, cached offline fallback. */
const CACHE='interview-lab-v14';
const ASSETS=['./','./index.html','./manifest.json','./icon.png','./icon512.png','./version.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('interview-lab-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){
   event.respondWith(fetch(req,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put('./index.html',copy)));}return response;}).catch(()=>caches.match('./index.html')));
 }else if(new URL(req.url).pathname.endsWith('/version.json')){
   event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>caches.match('./version.json')));
 }else{
   event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
 }
});
