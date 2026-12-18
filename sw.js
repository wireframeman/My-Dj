/* My DJ 8.0 Personal: offline cache isolated per deployment */
const base=new URL(self.registration.scope);
const PREFIX='mydj-personal-shell-'+encodeURIComponent(base.pathname)+'-';
const CACHE=PREFIX+'800-v1',SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./config.js'];
const shellURLs=new Set(SHELL.map(p=>new URL(p,base).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),configURL=new URL('./config.js',base).href;
 if(e.request.method!=='GET'||u.search||!shellURLs.has(u.href))return;
 if(e.request.mode==='navigate'||u.href===configURL){
  const key=u.href===configURL?'./config.js':'./index.html';
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){try{let c=await caches.open(CACHE);await c.put(key,r.clone())}catch(err){}}return r}).catch(async()=>await caches.match(key)||Response.error()));
 }else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
