const CACHE='mydj-shell-800',SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg'];
const base=new URL(self.registration.scope);
const shellURLs=new Set(SHELL.map(p=>new URL(p,base).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mydj-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.search||!shellURLs.has(u.href))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){try{let c=await caches.open(CACHE);await c.put('./index.html',r.clone())}catch(err){}}return r}).catch(async()=>await caches.match('./index.html')||Response.error()))}else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
