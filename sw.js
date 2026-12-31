const CACHE='chess-coach-v2';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png',
 'https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.wasm.js',
 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.wasm',
 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-solid-900.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const own=url.origin===location.origin;
  // Only this site's files and the fixed-version libraries are saved; ads and anything else go straight to the network.
  if(!own&&url.hostname!=='cdnjs.cloudflare.com')return;
  const fresh=()=>fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r});
  const saved=()=>caches.match(e.request,{ignoreSearch:own});
  // own files: newest first. Libraries have fixed versions: saved copy first.
  e.respondWith(own?fresh().catch(saved):saved().then(r=>r||fresh()));
});
