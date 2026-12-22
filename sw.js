const PREFIX='ruta-b-'+self.registration.scope+'-';
const CACHE=PREFIX+'2.0';
const ASSETS=['./','./index.html','./style.css','./app.js','./motor.js','./senales.js','./ruta.svg','./icon.svg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./libro.pdf',
 ...Array.from({length:11},(_,i)=>'./banco/'+String(i+1).padStart(2,'0')+'.js')];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const hit=await (await caches.open(CACHE)).match(r,{ignoreSearch:true});
  if(!hit)return fetch(r);
  const m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('Range')||'');
  if(!m)return hit;
  const b=await hit.blob(),start=+m[1],end=m[2]?Math.min(+m[2],b.size-1):b.size-1;
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}});
  return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':b.type,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+b.size}});
 })())
});
