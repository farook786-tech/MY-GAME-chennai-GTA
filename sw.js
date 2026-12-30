// Increment the cache version on each release. Install all dependencies before activation.
const cacheName='second-bell-5.0.1';
const files='scenes.webp marina.css marina.js cast.webp roles.js index.html style.css cover.png icon.png three.min.js campaign.js city.js jobs.js streets.js kho.js citystory.js mood.js stunts.js player.js play.js engines.mp3 coach.mp3 vicky.mp3 yaz.mp3'.split(' ');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('second-bell-')&&name!==cacheName)await caches.delete(name);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 const key=url.pathname==='/'?'index.html':url.pathname.slice(1);
 if(!files.includes(key))return;
 e.respondWith(caches.open(cacheName).then(c=>c.match(key)).then(hit=>hit||fetch(e.request)).catch(()=>fetch(e.request)))
});
