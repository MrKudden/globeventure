"""From repo root, run python tests/sydney.py with Playwright and Chromium."""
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
    revision='34e2a1e'
    p.goto(url)
    assert '0.16.1' in p.title()
    ev("setup();$('startcity').value='Bangkok';start();s.records.Bagagesortering=6;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    revision='73e60ec'
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    ev("s.city='Sydney';s.cities.push('Sydney');s.records.Strandbevakning=4;save()")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{await caches.open('globeventure-0170');const c=await caches.open('globeventure-0161');await c.add('./bangkok-games.js?v=0161')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    assert ev("$('city').src.endsWith('/sydney.webp')")
    ev("s.city='Bangkok';s.cities=['Bangkok'];render()")
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    assert '0.23.2' in p.title()
    ev("""checkCity('Sydney',{sights:sydneySights,places:sydneyPlaces,jobs:sydneyJobs,startShift:sydneyShift,
      mission1:'hayesQuest',mission2:'rubyQuest',work1:'lifeguard',work2:'keeper',guide:'Olivers hamnpromenad',
      shops:['Rubys kafé','Hamngrillen','Sydney vandrarhem'],cost:415,
      oldCities:['Stockholm','London','Paris','Rom','Kairo','Tokyo','Bangkok'],page:3,seal:'img[src$="stampSydney.webp"]'})""")
    print('v0.16.1 and v0.17.0 saves, 570 questions, 8 cities, 14 routes, stamp, icons, jobs, quests and economy OK')
    def inspect_sydney(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.sydneyMap .pin[data-city=Sydney]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/sydney.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/sydney-map-{w}.png')
        pins=p.locator('.pin[data-city=Sydney]:visible')
        titles=['Sydney Opera House','Sydney Harbour Bridge','Bondi Beach','Royal Botanic Garden',
                'Taronga Zoo','The Rocks','Jack Wilson','Emily Foster','Oliver Hayes','Ruby Mitchell',
                'Rubys kafé','Hamngrillen','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['jackWilson','emilyFoster','oliverHayes','rubyMitchell'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',3)")
        ev("""async()=>await document.querySelector('img[src$="stampSydney.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampSydney-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Kairo','Sydney']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalSydney.webp')
        p.screenshot(path=f'/tmp/arrivalSydney-{w}.png')
        ev("modal.close()")

    inspect_sydney(390,844)
    def tap(selector):
        p.locator(selector).first.tap()
    def choose(i=0):
        tap(f'#choices button:nth-child({i+1})')
    def shift(beach):
        name='Jacks livräddartorn' if beach else 'Emilys djurstation'
        tap(f'[data-place="{name}"]')
        choose(1)
        choose()
    def controls_fit():
        return ev("""() => [...document.querySelectorAll('.task17 button')].every(b=>{
            const r=b.getBoundingClientRect();
            return r.height>=44 && r.width>=44 && r.top>=0 && r.bottom<=innerHeight &&
              b.scrollWidth<=b.clientWidth && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        })""")
    def solve(beach):
        # Read only the visible briefing, never the game's solution state.
        if beach:
            line=p.locator('.key17 li').first.inner_text()
            signal,action=line.split(' · ')[1].split(' → ')
            p.locator('[data-guest]').filter(has_text=signal).tap()
            assert action in p.locator('.key17 .focus17').inner_text()
            assert controls_fit()
            p.get_by_role('button',name=action,exact=True).tap()
        else:
            name=p.locator('.task17 p').inner_text().split(' · ')[0]
            line=p.locator('.fact17').filter(has_text=name).inner_text()
            assert line==p.locator('.fact17.focus17').inner_text()
            for item in line.split('\n')[-1].split(' · '):
                assert controls_fit()
                p.get_by_role('button',name=item,exact=True).tap()
    ev("passport('pass',3)")
    p.screenshot(path='/tmp/sydney-pass.png')
    ev("modal.close()")
    earned=ev('s.earned')
    for beach in [True,False]:
        shift(beach)
        for level in range(5):
            solve(beach)
            assert ev("$('title').textContent==='Rätt!'")
            choose()
        ev('modal.close()')
    assert ev('s.earned')==earned+1200
    assert ev("s.records.Strandbevakning===5 && s.records.Djurvård===5 && s.career.Industri===100 && s.career.Konservering===100")
    ev("sydneyShift('keeper')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev("modal.close();s.time+=24;s.energy=s.food=100;render();save()")
    shift(True)
    p.locator('[data-guest]').filter(has_text='Simmar lugnt').tap()
    assert 'Välj gästen' in p.locator('.task17 p').inner_text()
    solve(True)
    choose()
    ev('modal.close()')
    shift(False)
    target=p.locator('.task17 p').inner_text().split(' · ')[0]
    food=p.locator('.fact17').filter(has_text=target).inner_text().split('\n')[-1].split(' · ')[0]
    for _ in range(2):
        p.locator('[data-care17]').filter(has_not_text=food).first.tap()
    assert 'Nästa gång' in p.locator('#title').inner_text()
    ev('modal.close()')
    assert ev('s.earned')==earned+1200
    print('Visible hints, both shifts, pay, records, retry, cancellation and daily limit OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0232b') && !keys.includes('globeventure-0170') && !keys.includes('globeventure-0161')}""")
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Sydney' && s.hayesQuest && s.rubyQuest && s.records.Djurvård===5")
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.sydneyMap .pin[data-city=Sydney]').length===14")
        inspect_sydney(w,h)
        for game in ['beachRound','animalRound']:
            ev(f'{game}(4,()=>true)')
            p.screenshot(path=f'/tmp/{game}-{w}.png')
            assert controls_fit(), (w,game)
            solve(game=='beachRound')
            ev('modal.close()')
    ev("localStorage.removeItem(key);home();setup();$('startcity').value='Sydney';start()")
    assert ev("s.city==='Sydney' && s.cities.length===1")
    assert not errors,errors
    print('Offline upgrade, resume, five touch layouts and new game OK')
    browser.close()
server.shutdown()
