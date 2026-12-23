const CACHE='caminhao-v7';
const FILES=['./','index.html','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;
  const nav=e.request.mode==='navigate';
  const key=nav?'index.html':e.request;
  e.respondWith(fetch(url.href,{cache:'no-store',credentials:'same-origin'}).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}
    return res;
  }).catch(()=>caches.match(key,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
