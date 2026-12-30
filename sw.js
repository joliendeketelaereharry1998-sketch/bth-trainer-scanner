// BTH Trainer Scanner — automatische, actuele navigatie. Geen API-cache.
const BTH_CACHE_PREFIX='bth-trainer-scanner-';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    try {
      for(const key of await caches.keys()){
        if(key.startsWith(BTH_CACHE_PREFIX))await caches.delete(key);
      }
    } catch(error) { /* Privacyinstellingen kunnen cache-opruiming blokkeren. */ }
    await self.clients.claim();
  })());
});
// Alleen navigaties naar de BTH scanner zelf; nooit de Google Apps Script API,
// ledengegevens, afbeeldingen, medische fiches of andere websites onderscheppen.
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||event.request.mode!=='navigate')return;
  const scope=new URL(self.registration.scope);
  const target=new URL(event.request.url);
  if(target.origin!==scope.origin||
     ![scope.pathname,scope.pathname+'index.html'].includes(target.pathname))return;
  event.respondWith((async()=>{
    try{
      // Een nieuwe aanvraag per opening, ook wanneer HTTP/CDN-cache een oude
      // HTML-versie heeft. URL van het beginscherm-icoon blijft onveranderd.
      const fresh=new URL('index.html',scope);
      fresh.searchParams.set('bth_open',String(Date.now()));
      return await fetch(fresh.href,{cache:'no-store',credentials:'same-origin'});
    }catch(error){
      return new Response('<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BTH Scanner</title><body style="font:18px Arial;padding:24px"><h1>Geen verbinding</h1><p>De trainer scanner heeft internet nodig. Probeer opnieuw wanneer je verbinding hebt.</p><button onclick="location.reload()" style="font:inherit;padding:12px">OPNIEUW PROBEREN</button></body></html>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}});
    }
  })());
});
