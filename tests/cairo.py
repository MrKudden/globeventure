"""Run from repo root with python tests/cairo.py (Playwright and Chromium)."""
import functools
import shutil
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

from browser235 import engine, Quiet as QuietHandler, offline
server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=Path.cwd()))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = getattr(pw,engine).launch()
    p = browser.new_page(has_touch=True,viewport={'width':390,'height':844})
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    ev = p.evaluate

    # Execute v0.13 under the same origin before loading the new version.
    def old(route):
        path = route.request.url.split('?')[0].removeprefix(url) or 'index.html'
        if path in ('index.html','game.js','style.css','rome.js','paris.js','audio.js'):
            data = subprocess.check_output(['git','show','82f4545:'+path])
            route.fulfill(body=data,content_type={'html':'text/html','css':'text/css','js':'text/javascript'}[path.split('.')[-1]]+'; charset=utf-8')
        else:
            route.continue_()
    p.route('**/*',old)
    p.goto(url)
    assert '0.13' in p.title()
    ev("setup();$('startcity').value='Rom';start();s.romeQuest=true;s.career.Mat=25;s.xp=70;save()")
    before = ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)') == before
    print('v0.13 save OK')
    ev("""() => {
      const sets=[cityKnowledge11.Kairo,...['giza','sphinx','tahrir','citadel','khan','azhar','nileGuide','foodTrail','cairoMuseum','cairoMarket'].map(k=>banks[k]),interview11.cairoMuseum,interview11.cairoMarket];
      const sizes=[100,25,25,25,25,25,25,20,20,100,100,40,40];
      const all=sets.flat();
      if(sets.some((b,i)=>b.length!==sizes[i]) || new Set(all.map(q=>q.t)).size!==570 ||
        all.some(q=>!q.t || q.a.length!==3 || new Set(q.a).size!==3 || !q.a[q.c] || q.a.some(x=>!x.trim()))) throw Error('Invalid questions');
    }""")
    p.add_script_tag(content=Path('tests/cairo-flows.js').read_text())
    ev('checkCairo()')
    print('570 questions, cities, routes, jobs, games, quests, meals and rest OK')
    p.reload()
    p.click('#resume')
    assert ev('s.city==="Kairo" && s.foodTrail && s.nileGuide && s.records.Fyndrestaurering===4')
    def inspect_map(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent=''")
        ev("async()=>await $('city').decode()")
        assert ev("$('city').src.endsWith('/cairo.webp') && document.body.scrollWidth <= innerWidth")
        pins=p.locator('.pin[data-city=Kairo]:visible')
        assert pins.count()==13
        assert ev("""() => {
          const points = [...document.querySelectorAll('.pin[data-city=Kairo]')].map(b=>b.getBoundingClientRect());
          const map = $('city').getBoundingClientRect();
          return points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.mouse.move(0,0)
        ev("document.activeElement.blur()")
        p.screenshot(path=f'/tmp/cairo-{w}.png')
        for i,title in enumerate(['Gizas pyramider','Sfinxen','Egyptiska museet','Kairos citadell',
                'Khan el-Khalili','Al-Azhar-moskén','Nadia Hassan','Omar Farouk','Salma Amin',
                'Youssef Adel','Nilkaféet','Vandrarhem','Världsatlas']):
            if w<=844:
                pins.nth(i).tap(timeout=3000)
            else:
                pins.nth(i).click(timeout=3000)
            assert ev("$('title').textContent")==title
            if 6<=i<=9:
                art=['nadia','omar','salma','youssef'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img'); await img.decode();return img.src}").endswith('/'+art+'.webp')
                if w in [390,844,1440]: p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',2)")
        ev("async()=>await $('body').querySelector('.stampart').decode()")
        p.screenshot(path=f'/tmp/stamp-{w}.png')
        ev("""() => {
          s.cash+=3000;
          for(const city of ['Rom','Kairo']){
            modal.close();
            routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img'); await img.decode();return img.naturalWidth}") == 1400
        p.screenshot(path=f'/tmp/arrival-{w}.png')
        ev("modal.close()")

    for w,h in [(390,844),(844,390),(320,568),(1440,900),(568,320)]:
        inspect_map(w,h)
    print('All map pins, portraits, stamp and arrival OK')
    p.set_viewport_size(dict(width=390,height=844))
    ev("localStorage.removeItem(key);home()")
    p.locator('button[onclick="setup()"]').click()
    p.select_option('#startcity','Kairo')
    p.locator('button[onclick="start()"]').click()
    p.locator('[data-place="Nadias museiverkstad"]').click()
    p.get_by_text('Restaurera fynd',exact=True).click()
    p.get_by_text('Starta passet',exact=True).click()
    p.add_script_tag(content=Path('tests/cairo-flows.js').read_text())
    ev('async()=>{await currentRelic}')
    assert p.locator('.bench237 canvas').is_visible()
    ev('modal.close()')
    assert ev('s.earned===0 && Object.keys(s.jobs).length===0')
    for w,h in [(390,844),(844,390),(320,568),(1440,900),(568,320)]:
        p.set_viewport_size(dict(width=w,height=h))
        ev('async()=>{window.board=await restoreCairo(3,()=>{})}')
        assert ev("""[...document.querySelectorAll('.relic237 button,.bench237 canvas')].every(b=>{
           const r=b.getBoundingClientRect();
           return r.width>=44&&r.height>=44&&r.bottom<=innerHeight&&r.left>=0&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        })"""),(w,h)
        x,y=ev("""()=>{
          const g=board.groups.at(-1),i=g.cells[Math.floor(g.cells.length/2)],n=board.fracture.n;
          const [u,v]=relicTurn(i%n+.5,Math.floor(i/n)+.5,g.turn);
          const r=board.canvas.getBoundingClientRect();
          window.piece=g;
          return [r.left+g.x+u*board.scale,r.top+g.y+v*board.scale];
        }""")
        p.touchscreen.tap(x,y)
        buttons=p.locator('.relic237 aside button')
        assert buttons.first.is_enabled()
        angle=ev('piece.turn')
        buttons.nth(1).tap()
        assert ev('piece.turn')==(angle+1)%4
        buttons.first.tap()
        assert ev('piece.turn')==angle
        before=ev('board.center(piece)')
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x+(-43 if x>w/2 else 43),y+(-35 if y>h/2 else 35),steps=4)
        p.mouse.up()
        assert ev('board.center(piece)')!=before
        buttons.last.tap()
        ev('modal.close()')
    ev("""async()=>{
      for(let i=0;i<20;i++){
        const level=i%4;
        const game=await restoreCairo(level,()=>{});
        solveRestoration(game,[4,6,9,12][level]);
        if(!document.querySelector('.relicReveal237 canvas'))throw Error('Reveal missing');
        $('choices').firstChild.click();modal.close();
      }
      if(Object.keys(s.restorations).length!==20||Object.values(s.restorations).some(n=>n!==1))throw Error('Rotation');
    }""")
    print('Mobile, landscape, desktop, new game and cancellation OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Kairo' && banks.cairoMuseum.length===100")
    assert ev("async()=> (await Promise.all(cairoArt.map(id=>caches.match('./'+A[id])))).every(r=>r?.ok)")
    ev("s.cities=['Stockholm','London','Paris','Rom','Kairo'];render()")
    inspect_map(375,812)
    inspect_map(1280,800)
    assert not errors, errors
    ev("async()=>{const game=await restoreCairo(3,()=>{});if(game.groups.length!==12)throw Error('Offline');modal.close()}")
    assert ev("""async()=>{
      const cache=await caches.open('globeventure-0238cc0');
      for(const [url,w,h] of [[cairoSheet,2560,2048],['assets/restoration-bench.webp',1920,960]]){
        if(!await cache.match(url))return false;
        const img=new Image();img.src=url;await img.decode();
        if(img.naturalWidth!==w||img.naturalHeight!==h)return false;
      }
      return true;
    }""")
    print('Offline OK, no JS or HTTP errors')
    browser.close()
server.shutdown()
