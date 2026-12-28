/* Saves the app on the phone so it opens without internet. Change V whenever a file changes. */
const V='fightiq-f1a7c29b1a',SHELL=['./', 'index.html', 'app.js', 'mat.js', 'data.js', 'tech.js', 'fighter.js', 'world.js', 'moves.js', 'phone.js', 'three.min.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fightiq-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});if(h)return h;const r=await fetch(e.request);if(r.status==200)c.put(e.request,r.clone());return r}))});
