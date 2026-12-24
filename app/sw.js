// MaturaFlow – praca offline. Sieć najpierw (żeby nowe kody i poprawki docierały od razu), pamięć podręczna, gdy nie ma internetu.
const C='mf-2d461e6a8a';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','test.html','icon-180.png','fonts/ah-400.woff2','fonts/ah-700.woff2','fonts/ah-ext-400.woff2','fonts/ah-ext-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
