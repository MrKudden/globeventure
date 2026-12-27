"""From repo root, run python tests/newyork.py with Playwright and Chromium."""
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
    revision='2e49c84'
    p.goto(url)
    assert '0.17.1' in p.title()
    ev("setup();$('startcity').value='Sydney';start();s.records.Strandbevakning=4;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    revision='5a31d35'
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    ev("s.city='New York';s.cities.push('New York');s.records.Broadway=4;save()")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{await caches.open('globeventure-0180');const c=await caches.open('globeventure-0171');await c.add('./sydney-games.js?v=0171')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    assert '0.23.2' in p.title()
    assert ev("$('city').src.endsWith('/newyork.webp')")
    ev("s.city='Sydney';s.cities=['Sydney'];render()")
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    ev("""checkCity('New York',{sights:nySights,places:nyPlaces,jobs:nyJobs,startShift:nyShift,
      mission1:'cohenQuest',mission2:'riveraQuest',work1:'nyTaxi',work2:'nyLight',guide:'Arthurs bokhandel',
      shops:['Isabellas deli','Brooklyn Pizza','Manhattan vandrarhem'],cost:385,
      oldCities:['Stockholm','London','Paris','Rom','Kairo','Tokyo','Bangkok','Sydney'],page:4,seal:'img[src$="stampNewYork.webp"]'})""")
    print('v0.17.1 and v0.18.0 saves, 570 questions, 9 cities, 16 routes, stamp, icons, jobs, quests and economy OK')

    # Independently enumerate legal simple paths and compare with the minimum in the game.
    for i in range(5):
        for mirror in (True,False):
            m=ev('([i,mirror])=>nyStreetMap(i,mirror)',[i,mirror])
            def paths(at,seen,cost):
                if at==m['goal']:
                    yield cost
                    return
                for e in m['links']:
                    a,b=e['a'],e['b']
                    if not e['rule'] and at==b:
                        a,b=b,a
                    if a==at and e['rule']!='x' and b not in seen:
                        yield from paths(b,seen+[b],cost+e['time'])
            for n in m['nodes']:
                possible=list(paths(n,[n],0))
                if possible:
                    assert min(possible)==m['dist'][n]
            assert m['dist'][m['start']]==[2,3,3,4,5][i]
    def inspect_newyork(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.nyMap .pin[data-city="New York"]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/newyork.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/newyork-map-{w}.png')
        pins=p.locator('.pin[data-city="New York"]:visible')
        titles=['Frihetsgudinnan','Empire State Building','Central Park','Times Square',
                'Brooklyn Bridge','Metropolitan Museum of Art','Marcus Reed','Evelyn Brooks','Arthur Cohen',
                'Isabella Rivera','Isabellas deli','Brooklyn Pizza','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['marcusReed','evelynBrooks','arthurCohen','isabellaRivera'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',4)")
        ev("""async()=>await document.querySelector('img[src$="stampNewYork.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampNewYork-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Kairo','New York']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalNewYork.webp')
        p.screenshot(path=f'/tmp/arrivalNewYork-{w}.png')
        ev("modal.close()")

    inspect_newyork(390,844)
    def tap(selector):
        p.locator(selector).first.tap()
    def choose(i=0):
        tap(f'#choices button:nth-child({i+1})')
    def shift(taxi):
        name='Marcus taxistation' if taxi else 'Evelyns teater'
        tap(f'[data-place="{name}"]')
        choose(1)
        choose()
    def fit():
        return ev("""() => [...document.querySelectorAll('.task18 button,#choices button')].every(b=>{
            const r=b.getBoundingClientRect();
            return r.height>=44 && r.width>=44 && r.top>=0 && r.bottom<=innerHeight &&
              b.scrollWidth<=b.clientWidth && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        })""")
    def taxi():
        for _ in range(10):
            if p.locator('#choices button').last.is_enabled():
                choose(2)
                return
            assert fit()
            choose(1)
            hint=p.locator('.brief18 strong').inner_text()
            assert hint.startswith('Kör till '),hint
            tap('[data-stop="'+hint.split()[2]+'"]')
        raise AssertionError('No arrival')
    def light():
        for cue in p.locator('.sheet18 div').all_inner_texts():
            for value in cue.split(' · '):
                assert fit(),value
                assert p.locator('.brief18 strong').inner_text().endswith(value)
                assert cue==p.locator('.cue18').inner_text()
                if len(p.locator('.sheet18 div').all_inner_texts())==3 and value.endswith('%'):
                    p.screenshot(path=f"/tmp/ny-stage-{p.viewport_size['width']}.png")
                p.get_by_role('button',name=value,exact=True).tap()
        choose(1)
    ev("passport('pass',4)")
    p.screenshot(path='/tmp/ny-pass.png')
    ev("modal.close()")
    earned=ev('s.earned')
    for drive in [True,False]:
        shift(drive)
        for level in range(5):
            if not level:
                tap('[data-stop]:enabled' if drive else '[data-light]')
                choose()
                assert p.locator('#choices button').first.is_disabled()
            if drive:
                taxi()
            else:
                light()
            assert ev("$('title').textContent==='Rätt!'")
            choose()
        ev('modal.close()')
    assert ev('s.earned')==earned+1200
    assert ev("s.records['New York Taxi']===5 && s.records.Broadway===5 && s.career.Industri===100 && s.career.Kultur===100")
    ev("nyShift('nyLight')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev("modal.close();s.time+=24;s.energy=s.food=100;render();save()")
    shift(True)
    start=p.locator('.cab18').get_attribute('data-stop')
    tap('[data-stop]:enabled')
    tap(f'[data-stop="{start}"]')
    assert 'Ångra' in p.locator('.brief18 strong').inner_text()
    tap('[data-stop]:enabled')
    tap('.end18')
    choose(2)
    assert 'Försök igen' in p.locator('.brief18 strong').inner_text()
    taxi()
    ev('modal.close()')
    shift(False)
    for _ in range(2):
        lamp,color,power=p.locator('.sheet18 div').inner_text().split(' · ')
        p.locator('[data-light]').filter(has_not_text=lamp).first.tap()
        tap('[data-light]')
        tap('[data-light]')
        choose(1)
    assert 'Nästa gång' in p.locator('#title').inner_text()
    ev('modal.close()')
    assert ev('s.earned')==earned+1200
    # Both equally fast first-level alternatives must earn full credit.
    for side in ['B','D']:
        ev("window.passed=false;nyTaxiRound(0,ok=>window.passed=ok)")
        start=p.locator('.cab18').get_attribute('data-stop')
        stop=side if start=='A' or side=='B' else 'F'
        tap(f'[data-stop="{stop}"]')
        tap('.end18')
        choose(2)
        assert ev('window.passed')
        ev('modal.close()')
    print('Both shifts, legal routes, instructions, undo, pay, records, retry, cancellation and daily limit OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0232b') && !keys.includes('globeventure-0180') && !keys.includes('globeventure-0171')}""")
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='New York' && s.cohenQuest && s.riveraQuest && s.records.Broadway===5")
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.nyMap .pin[data-city=\"New York\"]').length===14")
        inspect_newyork(w,h)
        for game in ['nyTaxiRound','nyLightRound']:
            ev(f'{game}(4,()=>true)')
            p.screenshot(path=f'/tmp/{game}-{w}.png')
            assert fit(),(w,game)
            if game=='nyTaxiRound':
                taxi()
            else:
                light()
            ev('modal.close()')
    ev("localStorage.removeItem(key);home();setup();$('startcity').value='New York';start()")
    assert ev("s.city==='New York' && s.cities.length===1")
    assert not errors,errors
    print('Offline upgrade, resume, five touch layouts and new game OK')
    browser.close()
server.shutdown()
