const S='crm-shell-1';
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const root=()=>new URL('./',self.registration.scope).href,ver=t=>+(t.match(/VER='([0-9]+)'/)||[])[1]||0;
/* بيفتح من الموبايل على طول، وبيشوف التحديث في الخلفية */
async function fresh(){const C=await caches.open(S),r=await fetch(root(),{cache:'no-cache'});if(!r.ok)return r;const n=ver(await r.clone().text()),o=await C.match(root()),v=o?ver(await o.text()):0;if(n>v){await C.put(root(),r.clone());if(v)for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({ver:n})}return r}
/* إشعارات الإدارة والمشرف */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'CRM بسمة ستارز',{body:d.b||'',tag:d.g||'crm',icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const L=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=L.find(x=>x.url.startsWith(root()));if(c){c.postMessage({home:1});return c.focus()}return self.clients.openWindow(root())})())});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')return e.respondWith((async()=>{const C=await caches.open(S),c=await C.match(root());if(c){e.waitUntil(new Promise(k=>setTimeout(k,1500)).then(fresh).catch(()=>{}));return c}return fresh()})());
 if(u.href.startsWith(root())&&/[.](png|json)$/.test(u.pathname)||/^fonts[.](gstatic|googleapis)[.]com$/.test(u.hostname))e.respondWith((async()=>{const C=await caches.open(S),c=await C.match(q);if(c)return c;const r=await fetch(q);if(r.ok||r.type==='opaque')C.put(q,r.clone());return r})())});
