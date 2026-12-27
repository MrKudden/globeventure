"""From repo root, run python tests/characters.py with Playwright and Chromium."""
import functools
import shutil
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=Path.cwd()))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(has_touch=True,viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    ev = p.evaluate

    def old(route):
        path = route.request.url.split('?')[0].removeprefix(url) or 'index.html'
        if path.endswith(('.html','.js','.css')):
            data = subprocess.check_output(['git','show',revision+':'+path])
            mime={'html':'text/html','css':'text/css','js':'text/javascript'}[path.split('.')[-1]]
            route.fulfill(body=data,content_type=mime+'; charset=utf-8')
        else:
            route.continue_()
    p.route('**/*',old)
    revision='b4df242'
    p.goto(url)
    assert '0.21.1' in p.title()
    ev("""setup();$('startcity').value='Paris';start();
        s.cities.push('Stockholm','Kiruna');s.records.Gruvan=5;s.anneQuest=true;
        s.career.Kultur=80;s.parisQuest=true;save()""")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{const c=await caches.open('globeventure-0211');await c.add('./assets/marcel.webp')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert '0.23.2' in p.title() and ev('JSON.stringify(s)')==previous
    print('v0.21.1 save retained')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null',timeout=20000)
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0232b')&&!keys.includes('globeventure-0211')}""")
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    # Expected dialogue titles and asset keys, in city order. Kerstin's job dialog uses the job title.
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
    assert list(cast)==ev('playableCities')
    out=Path('/tmp/identity22')
    out.mkdir(exist_ok=True)
    for width,height in [(844,390),(390,844),(1440,900)]:
        p.set_viewport_size(dict(width=width,height=height))
        for city,people in cast.items():
            ev("city=>{modal.close();s.city=city;render()}",city)
            seen=set()
            for index in range(p.locator('.pin:visible').count()):
                title=ev("""i=>{
                  modal.close();
                  const pin=[...document.querySelectorAll('.pin')].filter(el=>el.offsetWidth)[i];
                  if(pin.querySelector('img')?.src.endsWith('/i6.webp') || pin.querySelector('img')?.src.endsWith('/i7.webp'))return;
                  pin.click();
                  return modal.open?$('title').textContent:null;
                }""",index)
                if title not in people:continue
                key=people[title]
                img=p.locator('#body>img').first
                assert img.get_attribute('src')=='assets/'+key+'.webp',(title,key)
                assert img.evaluate("""async el=>{
                  await el.decode();
                  const r=el.getBoundingClientRect();
                  return el.naturalWidth>0 && r.width>0 && r.left>=0 && r.right<=innerWidth &&
                    r.top>=0 && r.bottom<=innerHeight+1;
                }"""),(width,title)
                if key in ['marcel','thomas']:
                    assert img.evaluate("el=>getComputedStyle(el).clipPath.startsWith('inset(')")
                p.screenshot(path=str(out/f'{width}-{key}.png'))
                seen.add(title)
            assert seen==set(people),(city,set(people)-seen,errors)
        print(width,'44 portraits OK')
    assert not errors,errors
    browser.close()
server.shutdown()
