var C='koreodans-v10',A=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','supabase.js','config.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return Promise.all(A.map(function(u){return c.add(u).catch(function(){})}))}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));
  self.clients.claim();
});
// Ağ öncelikli (güncellemeleri alır), ağ yoksa önbellek. Başka sitelere (Supabase, Google) karışmaz.
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(new Promise(function(res){
    var done=false,tm=setTimeout(function(){if(!done)fromCache()},4000);
    function fromCache(){caches.match(r,{ignoreSearch:true}).then(function(h){if(h&&!done){done=true;res(h)}})}
    fetch(r).then(function(n){
      clearTimeout(tm);
      if(n.ok){var cp=n.clone();caches.open(C).then(function(c){c.put(r,cp)})}
      if(!done){done=true;res(n)}
    }).catch(function(){
      clearTimeout(tm);
      caches.match(r,{ignoreSearch:true}).then(function(h){
        if(done)return;done=true;
        res(h||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
      });
    });
  }));
});
