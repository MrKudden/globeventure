"""python tests/developer.py [webkit|chromium]"""
import sys
import functools
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.server.disconnected:
            self.close_connection=True
            return
        super().do_GET()

    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=Path.cwd()))
server.disconnected=False
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    engine=sys.argv[1] if len(sys.argv)>1 else 'chromium'
    browser=getattr(pw,engine).launch()
    p=browser.new_page(viewport=dict(width=844,height=390),is_mobile=True,has_touch=True)
    p.set_default_timeout(12000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.add_init_script("""window.failedImages=[];
      window.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement && e.target.isConnected)
        failedImages.push(e.target.src)},true)""")
    ev=p.evaluate
    p.goto(url)
    ev("setup();start();s.cash=4321;s.records.fish=17;save()")
    ordinary=ev("localStorage.getItem('globeventure-v01')")
    ev("settings09()")
    p.locator('#choices button').first.click()
    p.get_by_text('Starta testläge',exact=True).click()
    p.wait_for_selector('#testTravel')
    assert ev("key==='globeventure-test-v01' && !s.records.fish")
    ev("s.energy=1;s.food=2;s.cash=0;developerMenu()")
    for i in range(3):
        p.locator('#testResources button').nth(i).click()
    assert ev("[s.energy,s.food,s.cash]")==[100,100,10000]
    ev("""async()=>{
      const old=await caches.open('globeventure-0232d');
      await old.put('./game.js?v=0232c',new Response('old tab'));
      await old.put(A.map,new Response('stale image'));
    }""")
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function("navigator.serviceWorker.controller!==null",timeout=60000)
    def check(selector):
        p.wait_for_selector(selector,state='attached')
        assert ev("""async sel=>{
          const items=[...document.querySelectorAll(sel)];
          for(const img of items){
            await img.decode();
            if(!img.naturalWidth||!img.naturalHeight)return false;
          }
          return true;
        }""",selector),selector
    cities=ev('playableCities')
    assert len(cities)==11
    cast={
      'Stockholm':{'Köksbiträde':'kerstin','Elias Berg':'elias','Mats Sjöberg':'mats','Nora Ek':'nora'},
      'London':{'Oliver Bennett':'oliver','Chloe Morgan':'chloe','Margaret Collins':'margaret','Raj Patel':'raj'},
      'Paris':{'Véronique Petit':'veronique','Marcel Fournier':'marcel','Lucien Moreau':'lucien','Thomas Girard':'thomas'},
      'Rom':{'Marco Bellini':'marco','Giulia Conti':'giulia','Vittorio Ricci':'vittorio','Sofia Romano':'sofia'},
      'Kairo':{'Nadia Hassan':'nadia','Omar Farouk':'omar','Salma Amin':'salma','Youssef Adel':'youssef'},
      'Tokyo':{'Kenji Tanaka':'kenji','Yuki Nakamura':'yuki','Haruto Sato':'haruto','Aiko Mori':'aiko'},
      'Bangkok':{'Mali':'mali','Somchai':'somchai','Niran':'niran','Pim':'pim'},
      'Sydney':{'Jack Wilson':'jackWilson','Emily Foster':'emilyFoster','Oliver Hayes':'oliverHayes','Ruby Mitchell':'rubyMitchell'},
      'New York':{'Marcus Reed':'marcusReed','Evelyn Brooks':'evelynBrooks','Arthur Cohen':'arthurCohen','Isabella Rivera':'isabellaRivera'},
      'Rio':{'Rafael Costa':'rafaelCosta','Beatriz Almeida':'beatrizAlmeida','Antônio Ferreira':'antonioFerreira','Camila Santos':'camilaSantos'},
      'Kiruna':{'Lennart Bergström':'lennartBergstrom','Elin Lundqvist':'elinLundqvist','Ánne':'anneKiruna','Viktor Nilsson':'viktorNilsson'}
    }
    for offline in [False,True]:
        if offline:
            # WebKit's transport-level offline emulation can abort before the
            # service worker receives a navigation. Cut the origin connection itself.
            server.disconnected=True
            if engine=='chromium':
                p.context.set_offline(True)
            print('Cached shell',ev("async()=>!!(await caches.match('./index.html'))"))
            p.reload()
            p.wait_for_selector('#testTravel')
            assert ev("s.city==='Kiruna'")
            assert ev("async()=>await (await fetch('./game.js?v=0232c')).text()")== 'old tab'
        for city in cities:
            ev("modal.close();developerMenu()")
            before=ev('[s.cash,s.energy,s.food,s.time]')
            p.select_option('#testCity',city)
            p.click('#testTravel')
            assert ev('s.city')==city and ev('[s.cash,s.energy,s.food,s.time]')==before
            check('#city')
            assert p.locator('.pin:visible').count()>0
            for portrait in cast[city].values():
                ev("key=>show('Portrait',pic(key),[])",portrait)
                check('#body img')
            ev("modal.close();world()")
            dest=cities[(cities.index(city)+1)%len(cities)]
            p.select_option('.atlasPicker',dest)
            check('.hero21 img')
            p.click('.atlasGo')
            assert p.locator('.fare21').count()>0
            ev("modal.close();developerMenu()")
            count=p.locator('#testGames button').count()
            assert count>0
            for i in range(count):
                ev("modal.close();s.energy=0;developerMenu()")
                p.locator('#testGames button').nth(i).click()
                assert ev("modal.open && !document.querySelector('#testTravel') && s.energy===100")
                assert not any(t in p.locator('#title').inner_text() for t in ['intervju','vila'])
                if city not in ['Paris','Rom']:
                    p.locator('#choices button').first.click()
                if city=='Tokyo' and i==0:
                    earned=ev('s.earned')
                    for _ in range(5):
                        ev("""()=>{
                          const order=[...document.querySelectorAll('[data-ingredient]')].map(e=>e.dataset.ingredient);
                          for(const x of order)document.querySelector('[data-food="'+x+'"]').click();
                          $('choices').children[1].click();
                          $('choices').children[0].click();
                        }""")
                    assert ev('s.earned')==earned+600
                if city=='Kiruna' and i==1:
                    assert ev("""async()=>{
                      const src='assets/ice-studio.webp';
                      const studio=selector=>getComputedStyle(document.querySelector(selector),'::before').backgroundImage.includes(src);
                      if(!studio('.ice20') || !await (await caches.open('globeventure-0238cc0')).match(src))return false;
                      const img=new Image();
                      img.src=src;
                      await img.decode();
                      const cells=document.querySelectorAll('.block20 button');
                      document.querySelectorAll('.model20 span').forEach((el,j)=>{
                        if(el.ariaLabel!=='is')cells[j].click();
                      });
                      $('choices').lastChild.click();
                      return Object.keys(JSON.parse(localStorage.getItem(key)).iceCollection).length>0 && studio('.reveal235') && img.naturalWidth===1920 && img.naturalHeight===960;
                    }""")
                p.wait_for_timeout(120)
                assert ev("modal.open && $('body').childElementCount>0")
                ev('modal.close()')
                p.wait_for_timeout(60)
                check('#city')
            assert ev("localStorage.getItem('globeventure-v01')")==ordinary
            print(engine,city,count,'launches, offline',offline)
        seals=set()
        for page in range(6):
            ev("i=>passport('pass',i)",page)
            check('.stamps img')
            seals.update(ev("[...document.querySelectorAll('.stamps img')].map(img=>img.src)"))
        assert len(seals)==11,seals
        assert ev('failedImages')==[],ev('failedImages')
    server.disconnected=False
    if engine=='chromium':
        p.context.set_offline(False)
    ev('developerMenu()')
    p.locator('#choices button').last.click()
    p.wait_for_url(url)
    assert ev("localStorage.getItem('globeventure-v01')")==ordinary
    p.click('#resume')
    assert ev("s.cash===4321 && s.records.fish===17 && !developerMode")
    assert not errors,errors[:5]
    browser.close()
server.shutdown()
