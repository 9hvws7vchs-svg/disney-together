// Disney Together v10: network-first so new releases replace the previous cached app.
const CACHE="disney-together-v10";
const CORE=["./","./index.html","./styles.css","./app.js","./config.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.allSettled(CORE.map(path=>cache.add(new Request(path,{cache:"reload"}))));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("disney-together-")&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 if(!new URL(req.url).pathname.startsWith(new URL(self.registration.scope).pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(req,{cache:"no-cache"});if(response.ok)await cache.put(req,response.clone());return response;}
  catch{const cached=await cache.match(req);return cached||(req.mode==="navigate"?await cache.match("./index.html"):null)||new Response("オフラインです。",{status:503});}
 })());
});
