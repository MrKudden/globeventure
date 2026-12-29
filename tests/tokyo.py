"""From repo root, run python tests/tokyo.py with Playwright and Chromium."""
import functools
import shutil
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

from browser235 import engine, Quiet, Gestures, offline

server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=Path.cwd()))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = getattr(pw,engine).launch()
    p = browser.new_page(has_touch=True,viewport={'width':390,'height':844})
    p.set_default_timeout(12000)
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
    revision='90730cc'
    p.goto(url)
    assert '0.15.0' in p.title()
    ev("setup();$('startcity').value='Tokyo';start();s.aikoQuest=true;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    ev("localStorage.removeItem(key)")
    revision='3168c0b'
    p.route('**/*',old)
    p.reload()
    assert '0.14.2' in p.title()
    ev("setup();$('startcity').value='Kairo';start();s.career.Handel=30;s.records.Fyndrestaurering=4;save()")
    saved=ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    ev("async()=>{const c=await caches.open('globeventure-0150');await c.add('./tokyo-games.js?v=0150')}")
    ev("async()=>{const c=await caches.open('globeventure-0142');await c.add('./cairo-games.js?v=0142')}")
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==saved
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    ev('checkTokyo()')
    print('v0.14.2 save, 570 questions, 6 cities, routes, icons, quests, jobs, purchases OK')

    def tap(selector):
        p.locator(selector).first.tap()
    def choose(i):
        tap(f'#choices button:nth-child({i+1})')
    def shift(name):
        tap(f'[data-place="{name}"]')
        choose(1)
        choose(0)
    def fill_sushi():
        parts=p.locator('[data-ingredient]').evaluate_all('(nodes)=>nodes.map(n=>n.dataset.ingredient)')
        for x in parts:
            tap(f'[data-food="{x}"]')
        choose(1)

    def inspect_tokyo(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.tokyoMap .pin[data-city=Tokyo]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/tokyo.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/map-{w}.png')
        pins=p.locator('.pin[data-city=Tokyo]:visible')
        titles=['Sensō-ji','Tokyo Skytree','Shibuya Crossing','Meiji Jingū','Kejserliga palatset',
                'Akihabara','Kenji Tanaka','Yuki Nakamura','Haruto Sato','Aiko Mori',
                'Tsukijis matstånd','Harajukus tehus','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['kenji','yuki','haruto','aiko'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',2)")
        ev("""async()=>await document.querySelector('img[src$="stampTokyo.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampTokyo-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Kairo','Tokyo']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalTokyo.webp')
        p.screenshot(path=f'/tmp/arrivalTokyo-{w}.png')
        ev("modal.close()")

    for dims in [(320,568),(568,320),(844,390),(1440,900),(390,844)]:
        inspect_tokyo(*dims)
    print('v0.15.0 save, 14 markers and seven images OK')
    p.screenshot(path='/tmp/tokyo-map.png')
    earned=ev('s.earned')
    shift('Kenjis sushikök')
    tap('[data-food="Gurka"]')
    choose(0)
    assert p.locator('#choices button').first.is_disabled()
    for i in range(5):
        if i==3:
            p.screenshot(path='/tmp/tokyo-sushi.png')
        fill_sushi()
        assert ev("$('title').textContent==='Rätt!' && !!document.querySelector('.plate15')")
        if i==4:
            p.screenshot(path='/tmp/tokyo-plate.png')
        choose(0)
    assert ev('s.earned')==earned+600
    assert ev('s.career.Restaurang===100 && s.records.Sushiservice===5')
    ev("modal.close();tokyoShift('sushi')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev('modal.close()')
    p.set_viewport_size(dict(width=844,height=390))
    shift('Yukis bagageservice')
    for i in range(6):
        def move_bag(wrong=False):
            bag=p.wait_for_function("""()=>{const el=document.querySelector('.cargo[data-type]');
              return el&&el.getBoundingClientRect().left>12?el:null}""").as_element()
            label=bag.inner_text().splitlines()
            assert len(label)==2,label
            target=['Manuell','kontroll'] if 'saknas' in ' '.join(label) else label
            bins=p.locator('[data-bin]').all()
            choices=[b for b in bins if b.inner_text().splitlines()==target]
            assert len(choices)==1,target
            dest=next(b for b in bins if b.inner_text().splitlines()!=target) if wrong else choices[0]
            r=bag.bounding_box()
            p.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2)
            p.mouse.down()
            dest_box=dest.bounding_box()
            p.mouse.move(dest_box['x']+dest_box['width']/2,dest_box['y']+dest_box['height']/2)
            p.mouse.up()
        if i==0:
            move_bag(True)
            assert 'ett försök kvar' in p.locator('.quay23 output').inner_text()
        move_bag()
    p.wait_for_function('s.records.Bagagesortering===6',timeout=49000)
    assert ev('s.earned')==earned+600+6*25+5
    assert ev('s.career.Industri===80 && s.records.BagagesorteringCombo===6')
    ev("modal.close();tokyoShift('rail')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev('modal.close();s.time+=24;s.food=s.energy=100;render()')
    p.set_viewport_size(dict(width=320,height=568))
    shift('Kenjis sushikök')
    for _ in range(2):
        tap('[data-food="Gurka"]')
        tap('[data-food="Ris"]')
        choose(1)
    assert 'Nästa gång' in p.locator('#title').inner_text()
    ev('modal.close()')
    assert ev('s.earned')==earned+600+6*25+5
    print('Touch, undo, daily limit, error recovery, incomplete tags, cancellation and bonuses OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("async()=>{const keys=await caches.keys();return keys.includes('globeventure-0238cc0') && keys.includes('globeventure-0150') && keys.includes('globeventure-0142')}")
    assert ev("""async()=>{
      const list=[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href);
      return (await Promise.all(list.map(url=>caches.match(url)))).every(r=>r?.ok);
    }""")
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Tokyo' && s.aikoQuest && s.harutoQuest && s.records.Sushiservice===5")
    assert ev("async()=> (await Promise.all(tokyoAssets.map(id=>caches.match('./'+A[id])))).every(r=>r?.ok)")
    inspect_tokyo(375,812)
    inspect_tokyo(1280,800)
    for w,h in [(320,568),(568,320)]:
        p.set_viewport_size(dict(width=w,height=h))
        for game,index in [('tokyoSushi',4)]:
            ev(f'{game}({index},()=>true)')
            assert ev('''() => [...document.querySelectorAll('.task15 button,#choices button')].every(b=>{
                const r=b.getBoundingClientRect();
                return r.height>=44 && r.width>=44 && r.top>=0 && r.bottom<=innerHeight &&
                  b.scrollWidth<=b.clientWidth && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            })'''), (w,game)
            p.screenshot(path=f'/tmp/{game}-final-{w}.png')
            ev('modal.close()')
    for w,h in [(320,568),(390,844),(568,320),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.tokyoMap .pin[data-city=Tokyo]').length===14")
        shift('Kenjis sushikök')
        assert ev("$('body').scrollWidth<=$('body').clientWidth")
        p.screenshot(path=f'/tmp/sushi-{w}.png')
        fill_sushi()
        ev('modal.close()')
    assert ev("""async()=>{
      s.city='Kairo';render();
      const board=await restoreCairo(0,()=>{});
      return board.groups.length===4 && board.groups.every(g=>g.art.width && g.art.height);
    }""")
    assert p.locator('.bench237 canvas').is_visible()
    ev("modal.close();localStorage.removeItem(key);home();setup();$('startcity').value='Tokyo';start()")
    assert ev("s.city==='Tokyo' && s.cities.length===1")
    assert not errors,errors
    print('Offline upgrade, Tokyo and visual Cairo puzzle, resume and new game OK')
    browser.close()
server.shutdown()
