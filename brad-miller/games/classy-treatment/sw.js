// Offline support: cache the game shell, fonts as they load
const C='dgc-game-v4';
const SHELL=['./','index.html','manifest.webmanifest','assets/logo-px.png','assets/brad-px.png','assets/icon-192.png','assets/icon-512.png','assets/jingle.mp3','assets/menu.mp3','assets/game.mp3','assets/dogs/dogs.json',...['golden','lab','dalmatian','corgi','husky','poodle','beagle','pitbull','chihuahua','dachshund'].map(b=>'assets/dogs/'+b+'-px.png')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&(e.request.url.startsWith(self.location.origin)||/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match('index.html'))));
});
