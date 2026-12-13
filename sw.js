const CACHE='wirdku-v1';
const FILES=['./','index.html','manifest.webmanifest','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png',
'fonts/amiri-arabic-400-normal.woff2','fonts/amiri-arabic-700-normal.woff2','fonts/amiri-latin-400-normal.woff2','fonts/amiri-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok)caches.open(CACHE).then(c=>c.put(r,res.clone()));return res}).catch(()=>hit||caches.match('index.html'));
    return hit||net;
  }));
});
