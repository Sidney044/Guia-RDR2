const id='guia-oeste-rdr2-9c82a855785349b5'
const scope=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch('cache.json',{cache:'reload'})
 const data=await r.json()
 if(data.id!==id)throw Error('Edição inconsistente')
 const cache=await caches.open(id)
 await cache.addAll([...data.files,'cache.json'].map(p=>new Request(new URL(p,scope),{cache:'reload'})))
})()))
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('guia-oeste-rdr2-')&&key!==id)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(scope))return
 const url=new URL(e.request.url)
 if(url.pathname===new URL(scope).pathname)url.pathname+='index.html'
 url.search=''
 e.respondWith(caches.open(id).then(async c=>(await c.match(url.href))||fetch(e.request)))
})
