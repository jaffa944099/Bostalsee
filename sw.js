'use strict';
const prefix='winter-miles-';
const cacheName=prefix+'v3';
const pages=['./','./index.html','./plan.html'];
const app=['./planner.js?v=3','./planner.css?v=3','./itinerary.json?v=3'];
const assets=['./mark.svg','./lake.svg','./fonts/DMSans_400Regular.woff','./fonts/DMSans_700Bold.woff','./fonts/Fraunces_700Bold.woff'];
const absolute=path=>new URL(path,self.registration.scope).href;
const core=[...pages,...app,...assets].map(absolute);
const byPath=new Map(core.map(url=>[new URL(url).pathname,url]));
// Also support a tab that loaded the old shell before this worker was installed.
for(const [i,path] of ['./app.js','./style.css','./trip.json'].entries()){
  byPath.set(new URL(absolute(path)).pathname,absolute(app[i]));
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(core.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
})()));
async function serve(request,key){
  const cache=await caches.open(cacheName);
  // Recheck the page, scripts and encrypted itinerary online, including on returning phones.
  // Never store URL fragments, search strings from a navigation or packing API responses.
  if(!assets.some(a=>absolute(a)===key)){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),5000);
    try{
      const response=await fetch(request,{cache:'no-cache',signal:controller.signal});
      if(response.ok){
        if(core.includes(request.url))await cache.put(key,response.clone()).catch(()=>{});
        return response;
      }
    }catch{}finally{clearTimeout(timeout)}
  }
  return (await cache.match(key))||fetch(request);
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
  const key=byPath.get(new URL(request.url).pathname);
  if(key)event.respondWith(serve(request,key));
});
