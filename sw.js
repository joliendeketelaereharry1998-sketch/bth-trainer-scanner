// BTH Trainer Scanner — netwerk-only. Geen offline registraties of ledengegevens.
const BTH_CACHE_PREFIX='bth-trainer-scanner-';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith(BTH_CACHE_PREFIX))await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
// Geen fetch-handler: geen caching van HTML, API-antwoorden of QR-gerelateerde gegevens.
