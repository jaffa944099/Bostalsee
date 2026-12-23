'use strict';
const prefix='winter-miles-';
const cacheName=prefix+'v2';
const core=['./','./index.html','./style.css','./app.js','./trip.json','./mark.svg','./lake.svg','./fonts/DMSans_400Regular.woff','./fonts/DMSans_700Bold.woff','./fonts/Fraunces_700Bold.woff'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(core.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const name=new URL(e.request.url).pathname;
  if(!core.some(p=>new URL(p,self.registration.scope).pathname===name))return;
  e.respondWith(caches.open(cacheName).then(async c=>{
    const cached=await c.match(e.request,{ignoreSearch:true});
    if(cached)return cached;
    return fetch(e.request);
  }));
});
