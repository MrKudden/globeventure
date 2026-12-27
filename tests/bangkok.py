"""From repo root, run python tests/bangkok.py with Playwright and Chromium."""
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
    revision='2b122cf'
    p.goto(url)
    assert '0.15.2' in p.title()
    ev("setup();$('startcity').value='Tokyo';start();s.records.Bagagesortering=6;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{await caches.open('globeventure-0160');const c=await caches.open('globeventure-0152');await c.add('./tokyo-games.js?v=0152')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    ev('checkBangkok()')
    print('v0.15.2 save, 570 questions, 7 cities, 12 routes, icons, quests, jobs, purchases OK')

    def inspect_bangkok(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.bangkokMap .pin[data-city=Bangkok]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/bangkok.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/bangkok-map-{w}.png')
        pins=p.locator('.pin[data-city=Bangkok]:visible')
        titles=['Grand Palace','Wat Arun','Wat Pho','Chatuchakmarknaden','Jim Thompson House',
                'Lumphiniparken','Mali','Somchai','Niran','Pim',
                'Nirans gatukök','Kafé vid kanalen','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['mali','somchai','niran','pim'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',3)")
        ev("""async()=>await document.querySelector('img[src$="stampBangkok.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampBangkok-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Kairo','Bangkok']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalBangkok.webp')
        p.screenshot(path=f'/tmp/arrivalBangkok-{w}.png')
        ev("modal.close()")

    inspect_bangkok(390,844)
    def tap(selector):
        p.locator(selector).first.tap()
    def choose(i):
        tap(f'#choices button:nth-child({i+1})')
    def shift(name):
        tap(f'[data-place="{name}"]')
        choose(1)
        choose(0)
    def pattern():
        return p.locator('.rings16>div:first-child [data-bloom]').evaluate_all('(nodes)=>nodes.map(n=>n.dataset.bloom)')
    def flower(i):
        tap(f'[data-flower="{i}"]')
    def sail(i):
        tap(f'[data-dock="{i}"]')

    for i,expected in enumerate([2,3,4,5,7]):
        for reverse in [True,False]:
            assert ev('''([i,reverse,steps])=>{
              const m=canalMap(i,reverse);
              return m.solution.length===steps+1 && m.solution[0]===m.start &&
                m.solution.at(-1)===m.goal &&
                m.solution.slice(1).every((n,k)=>m.neighbors(m.solution[k]).includes(n)) &&
                m.links.filter(l=>l.closed).every(l=>!m.neighbors(l.a).includes(l.b));
            }''',[i,reverse,expected])
    p.screenshot(path='/tmp/bangkok-city.png')
    ev("passport('pass',3)")
    p.screenshot(path='/tmp/bangkok-pass.png')
    ev('modal.close()')
    earned=ev('s.earned')
    shift('Malis blomstermarknad')
    flower(0)
    choose(0)
    assert p.locator('#choices button').first.is_disabled()
    for i in range(5):
        seq=pattern()
        assert len(seq)==[3,4,5,6,8][i]
        if i==4:
            p.screenshot(path='/tmp/bangkok-flowers.png')
        for n in seq:
            assert ev("blooms["+n+"][0]") in p.locator('.tools16 p').inner_text()
            flower(n)
        choose(1)
        assert ev("$('title').textContent==='Rätt!'")
        choose(0)
    assert ev('s.earned')==earned+600
    assert ev('s.career.Handel===100 && s.records.Kransverkstad===5')
    ev("modal.close();bangkokShift('florist')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev('modal.close()')
    p.set_viewport_size(dict(width=844,height=390))
    shift('Somchais brygga')
    # Independently find a route using open connections, starting from the displayed boat.
    def route(i):
        start=int(p.locator('.here16').get_attribute('data-dock'))
        goal=int(p.locator('.goal16').get_attribute('data-dock'))
        links=ev(f'canals16[{i}].links.filter(x=>!canals16[{i}].closed.includes(x))')
        paths=[[start]]
        for path in paths:
            if path[-1]==goal:
                return path[1:]
            for edge in links:
                pair=[int(x,16) for x in edge]
                if path[-1] in pair:
                    to=pair[1-pair.index(path[-1])]
                    if to not in path:
                        paths.append(path+[to])
        raise AssertionError('No route')
    for i in range(5):
        steps=route(i)
        assert len(steps)==[2,3,4,5,7][i],steps
        if not i:
            sail(steps[0])
            choose(0)
            assert route(i)==steps
        if i==4:
            p.screenshot(path='/tmp/bangkok-boat.png')
        for n in steps:
            if n==steps[-1]:
                assert 'släppa av' in p.locator('.guide16').inner_text()
            choose(1)
            assert ev('''() => {
                const id=+document.querySelector('.here16').dataset.dock;
                const m=canalMap(+$('title').textContent.split(' · ')[1][0]-1,false);
                return m.neighbors(id).some(n=>document.querySelector('.guide16 p').textContent==='Tryck på '+docks16[n]+'.');
            }''')
            sail(n)
        assert ev("$('title').textContent==='Rätt!'")
        choose(0)
    assert ev('s.earned')==earned+1200
    assert ev('s.career.Industri===100 && s.records.Kanaltransport===5')
    ev('modal.close();s.time+=24;s.food=s.energy=100;render()')
    p.set_viewport_size(dict(width=320,height=568))
    shift('Malis blomstermarknad')
    for _ in range(2):
        seq=pattern()
        for n in seq:
            flower(1-int(n))
        choose(1)
    assert 'Nästa gång' in p.locator('#title').inner_text()
    ev('modal.close()')
    shift('Somchais brygga')
    start=int(p.locator('.here16').get_attribute('data-dock'))
    sail(route(0)[0])
    sail(start)
    assert 'Försök igen' in p.locator('.guide16').inner_text()
    ev('modal.close()')
    assert ev('s.earned')==earned+1200
    print('Both shifts, wages, careers, records, daily limit, undo, retries and cancellation OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("async()=>{const keys=await caches.keys();return keys.includes('globeventure-0234') && !keys.includes('globeventure-0160') && !keys.includes('globeventure-0152')}")
    assert ev('''async()=>{
        const files=[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href);
        return (await Promise.all(files.map(url=>caches.match(url)))).every(r=>r?.ok);
    }''')
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Bangkok' && s.pimQuest && s.niranQuest && s.records.Kransverkstad===5")
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.bangkokMap .pin[data-city=Bangkok]').length===14")
        inspect_bangkok(w,h)
        for game in ['garlandRound','canalRound']:
            ev(f'{game}(4,()=>true)')
            p.screenshot(path=f'/tmp/{game}-{w}.png')
            assert ev("""() => [...document.querySelectorAll('.task16 button,#choices button')].every(b=>{
                const r=b.getBoundingClientRect();
                return r.height>=44 && r.width>=44 && r.top>=0 && r.bottom<=innerHeight &&
                  b.scrollWidth<=b.clientWidth && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            })"""), (w,game,ev("""[...document.querySelectorAll('.task16 button,#choices button')].map(b=>{
              const r=b.getBoundingClientRect();
              return [b.textContent.trim(),r.width,r.height,r.y,b.scrollWidth,b.clientWidth,
                      b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))];
            })"""))
            if game=='garlandRound':
                flower(pattern()[0])
            else:
                sail(route(4)[0])
            ev('modal.close()')
    ev("modal.close();localStorage.removeItem(key);home();setup();$('startcity').value='Bangkok';start()")
    assert ev("s.city==='Bangkok' && s.cities.length===1")
    assert not errors,errors
    print('Offline upgrade, new game and touch controls in five viewport sizes OK')
    browser.close()
server.shutdown()
