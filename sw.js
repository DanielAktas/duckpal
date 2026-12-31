/* Offline play. The whole game is saved as one set per version, so files from two versions never mix.
   build.py changes V each time. If you edit a file by hand on GitHub, change V too, or devices will keep the old copy.
   Saved ducks are not stored here. */
const V='beta-9',C='duckpal-'+V,F=['./','index.html','style.css','three.min.js','icons.js','state.js','sound.js','world.js','report.js','game.js','baloo-500.woff2','baloo-700.woff2','baloo-800.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('duckpal-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
