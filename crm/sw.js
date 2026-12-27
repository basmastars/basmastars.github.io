const S='crm-shell-1';
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const root=()=>new URL('./',self.registration.scope).href;
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')return e.respondWith((async()=>{const C=await caches.open(S);try{const r=await Promise.race([fetch(q,{cache:'no-store'}),new Promise((_,n)=>setTimeout(n,4000))]);if(r.ok)C.put(root(),r.clone());return r}catch{return await C.match(root())||fetch(q)}})());
 if(u.href.startsWith(root())&&/\.(png|json)$/.test(u.pathname)||/^fonts\.(gstatic|googleapis)\.com$/.test(u.hostname))e.respondWith((async()=>{const C=await caches.open(S),c=await C.match(q);if(c)return c;const r=await fetch(q);if(r.ok||r.type==='opaque')C.put(q,r.clone());return r})())});
