/* Lets the home page and every chapter you have opened work without internet.
   Always tries the network first, so an edited chapter shows up on the next visit.
   Reading progress is not stored here: it lives in localStorage. */
const CACHE='bible-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{ skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))); });
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{ const res=await fetch(r.url,{cache:'no-cache'}); if(res.ok) e.waitUntil(c.put(r.url,res.clone())); return res; }
    catch(err){ return (await c.match(r.url,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('index.html'))||Response.error(); }
  })());
});
