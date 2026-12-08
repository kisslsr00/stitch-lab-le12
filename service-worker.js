// STITCH LAB v6.0 — only local shell assets are cached. User photos and orders are uploaded only after Supabase login and explicit sync consent.
const CACHE_NAME='stitch-lab-le12-v6-01';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stitch-lab-le12-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith((req.mode==='navigate'?fetch(req).then(res=>{if(res.ok)caches.open(CACHE_NAME).then(c=>c.put('./index.html',res.clone()));return res}).catch(()=>caches.match('./index.html')):caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok)caches.open(CACHE_NAME).then(c=>c.put(req,res.clone()));return res}))));
});
