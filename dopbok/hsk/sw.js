/* Lets the index and every chapter you have opened work without internet.
   Pages: network first, so an edit shows up on the next visit. Sound clips and fonts: saved copy first. */
const CACHE='hsk-v2';
const CORE=['./','index.html','chapter.html','player.css','player.js','memory.js','scenes.js','props.js','dict.js','toc.js','fonts/bricolage-latin.woff2','fonts/bricolage-latin-ext.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{ skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))); });
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')) return;
  e.respondWith((async()=>{ const c=await caches.open(CACHE), key=u.origin+u.pathname;
    if(/\.(mp3|woff2)$/.test(u.pathname)){ const hit=await c.match(key); if(hit) return hit; }
    try{ const res=await fetch(r.url,{cache:'no-cache'}); if(res.ok) e.waitUntil(c.put(key,res.clone())); return res; }
    catch(err){ return (await c.match(key))||(r.mode==='navigate'&&await c.match('index.html'))||Response.error(); } })());
});
