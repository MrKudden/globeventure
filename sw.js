const CACHE='globeventure-0235b';const FILES=["./assets/ice-studio.webp","./ice-studio.js?v=0235b","./developer.js?v=0235b","./assets/sorting/london-terminal.webp","./assets/sorting/tokyo-terminal.webp","./assets/sorting/parcel.webp","./assets/sorting/parcel-2.webp","./assets/sorting/parcel-3.webp","./assets/sorting/suitcase.webp","./assets/sorting/suitcase-2.webp","./assets/sorting/suitcase-3.webp","./assets/sorting/postal-bin.webp","./assets/sorting/postal-bin-2.webp","./assets/sorting/postal-bin-3.webp","./assets/sorting/baggage-bin.webp","./assets/sorting/baggage-bin-2.webp","./assets/sorting/baggage-bin-3.webp","./sorting-collection.js?v=0235b","./sorting-collection.css?v=0235b","./sorting-engine.js?v=0235b","./stockholm-fish.js?v=0235b","./stockholm-fish.css?v=0235b","./assets/sorting/salmon.webp","./assets/sorting/cod.webp","./assets/sorting/herring.webp","./assets/sorting/crate.webp","./assets/sorting/stockholm-harbour.webp","./assets/sorting/belt.webp","./assets/sorting/belt-full.webp","./assets/arrivalStockholm.webp","./assets/stampStockholm.webp","./atlas.js?v=0235b","./atlas.css?v=0235b","./assets/earth.js?v=0235b","./assets/sea21.webp","./assets/land21.webp","./assets/kiruna.webp","./assets/arrivalKiruna.webp","./assets/stampKiruna.webp","./assets/lennartBergstrom.webp","./assets/elinLundqvist.webp","./assets/anneKiruna.webp","./assets/viktorNilsson.webp","./kiruna-questions.js?v=0235b","./kiruna-work.js?v=0235b","./kiruna-games.js?v=0235b","./kiruna.js?v=0235b","./kiruna.css?v=0235b","./assets/rio.webp","./assets/arrivalRio.webp","./assets/stampRio.webp","./assets/rafaelCosta.webp","./assets/beatrizAlmeida.webp","./assets/antonioFerreira.webp","./assets/camilaSantos.webp","./rio-questions.js?v=0235b","./rio-work.js?v=0235b","./rio-games.js?v=0235b","./rio.js?v=0235b","./rio.css?v=0235b","./assets/newyork.webp","./assets/arrivalNewYork.webp","./assets/stampNewYork.webp","./assets/marcusReed.webp","./assets/evelynBrooks.webp","./assets/arthurCohen.webp","./assets/isabellaRivera.webp","./newyork-questions.js?v=0235b","./newyork-work.js?v=0235b","./newyork-games.js?v=0235b","./newyork.js?v=0235b","./newyork.css?v=0235b","./assets/sydney.webp","./assets/arrivalSydney.webp","./assets/stampSydney.webp","./assets/jackWilson.webp","./assets/emilyFoster.webp","./assets/oliverHayes.webp","./assets/rubyMitchell.webp","./sydney-questions.js?v=0235b","./sydney-work.js?v=0235b","./sydney-games.js?v=0235b","./sydney.js?v=0235b","./sydney.css?v=0235b","./assets/bangkok.webp","./assets/arrivalBangkok.webp","./assets/stampBangkok.webp","./assets/mali.webp","./assets/somchai.webp","./assets/niran.webp","./assets/pim.webp","./bangkok-questions.js?v=0235b","./bangkok-work.js?v=0235b","./bangkok-games.js?v=0235b","./bangkok.js?v=0235b","./bangkok.css?v=0235b","./city-activities.js?v=0235b","./assets/tokyo.webp","./assets/arrivalTokyo.webp","./assets/stampTokyo.webp","./assets/kenji.webp","./assets/haruto.webp","./assets/aiko.webp","./assets/yuki.webp","./tokyo-questions.js?v=0235b","./tokyo-work.js?v=0235b","./tokyo-games.js?v=0235b","./tokyo.js?v=0235b","./tokyo.css?v=0235b","./assets/cairo.webp","./assets/arrivalCairo.webp","./assets/stampCairo.webp","./assets/nadia.webp","./assets/omar.webp","./assets/salma.webp","./assets/youssef.webp","./cairo-questions.js?v=0235b","./cairo-work.js?v=0235b","./cairo-games.js?v=0235b","./cairo.js?v=0235b","./","./audio.js?v=0235b","./index.html","./style.css?v=0235b","./game.js?v=0235b","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/map.webp","./assets/bg.webp","./assets/logo.webp","./assets/kerstin.webp","./assets/elias.webp","./assets/mats.webp","./assets/nora.webp","./assets/i0.webp","./assets/i1.webp","./assets/i2.webp","./assets/i3.webp","./assets/i4.webp","./assets/i5.webp","./assets/i6.webp","./assets/i7.webp","./assets/i8.webp","./assets/i9.webp","./assets/i10.webp","./assets/i11.webp","./assets/i12.webp","./assets/i13.webp","./assets/i14.webp","./assets/i15.webp","./assets/london.webp","./assets/arrival.webp","./assets/stampLondon.webp","./assets/depot.webp","./assets/margaret.webp","./assets/oliver.webp","./assets/raj.webp","./assets/chloe.webp","./paris.js?v=0235b","./assets/arrivalParis.webp","./assets/art-arles.webp","./assets/art-flowers.webp","./assets/art-portrait.webp","./assets/art-wheat.webp","./assets/bakeryParis.webp","./assets/customersParis.webp","./assets/lucien.webp","./assets/marcel.webp","./assets/paris.webp","./assets/pastriesParis.webp","./assets/stampParis.webp","./assets/studioParis.webp","./assets/thomas.webp","./assets/veronique.webp","./assets/trayParis.webp", "./rome.js?v=0235b","./assets/rome.webp","./assets/arrivalRome.webp","./assets/stampRome.webp","./assets/marco.webp","./assets/giulia.webp","./assets/vittorio.webp","./assets/sofia.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
// Older open tabs may still need versioned scripts from their installed cache.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{
   const navigation=req.mode==='navigate'||req.destination==='document';
   // If storage is unavailable, still allow network image loads.
   let cache,cached;
   try{
     cache=await caches.open(CACHE);
     cached=await cache.match(navigation?'./index.html':req);
   }catch{}
   if(!navigation&&cached?.ok)return cached;
   async function fallback(){
     if(cached?.ok)return cached;
     if(!navigation){
       try{return await caches.match(req)}catch{}
     }
   }
   try{
     const response=await fetch(req,{cache:'no-cache'});
     if(!response.ok)return (await fallback())||response;
     // Keep the installed shell paired with its scripts for offline use.
     if(!navigation&&cache&&response.status===200){
       try{await cache.put(req,response.clone())}catch{}
     }
     return response;
   }catch{
     return (await fallback())||Response.error();
   }
 })());
});
