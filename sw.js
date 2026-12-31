const name='elevenink-v1.0.1';
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['/','/app.webmanifest','/icon192.png','/icon512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('elevenink-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const req=e.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin)return;
if(req.mode==='navigate'&&['/','/index.html'].includes(url.pathname)){e.respondWith(fetch(req).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.match('/')))}
else if(['/icon512.png','/icon192.png','/app.webmanifest'].includes(url.pathname)){e.respondWith(caches.match(req).then(r=>r||fetch(req)))}});