"""From repo root, run python tests/atlas.py with Playwright and Chromium."""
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
    revision='04a8240'
    p.goto(url)
    assert '0.20.1' in p.title()
    ev("setup();$('startcity').value='Stockholm';start();s.cash=50000;save()")
    previous=ev('JSON.stringify(s)')
    # Capture actual v0.20.1 offers without buying tickets or changing the save.
    old_offers=ev("""() => {
      const original=show,origin=s.city,result={};
      const confirm=confirmTrip;
      try{
        confirmTrip=(to,o)=>result[s.city+'/'+to].push(o);
        show=(title,body,buttons)=>buttons.slice(0,-1).forEach(b=>b[1]());
        for(const a of playableCities)for(const b of playableCities)if(a!==b){
          s.city=a;result[a+'/'+b]=[];routes(b);
        }
      }finally{show=original;confirmTrip=confirm;s.city=origin}
      return result;
    }""")
    revision='865e7ee'
    p.reload()
    p.click('#resume')
    assert '0.21.0' in p.title() and ev('JSON.stringify(s)')==previous
    ev("passport()")
    assert p.locator('.cityseal:not(.locked) svg[aria-label="Stockholm"]').count()==1
    ev("async()=>{await caches.open('globeventure-0201');await caches.open('globeventure-0210')}")

    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    assert '0.23.8' in p.title()
    def check_art(selector,key,dims):
        img=p.locator(selector).first
        assert img.get_attribute('src').endswith('/'+key+'.webp')
        assert img.evaluate('async el=>{await el.decode();return [el.naturalWidth,el.naturalHeight]}')==dims
        img.wait_for(state="visible")
    ev("passport()")
    check_art('.cityseal .stampart','stampStockholm',[420,280])
    p.screenshot(path='/tmp/stockholm-pass.png')
    ev("modal.close()")
    assert ev('JSON.stringify(s)')==previous
    offers=ev("""() => Object.fromEntries(playableCities.flatMap(a=>playableCities.filter(b=>a!==b)
      .map(b=>[a+'/'+b,travelOptions(a,b)])))""")
    assert len(offers)==110 and offers==old_offers
    print('Save upgrade, 110 routes and',sum(map(len,offers.values())),'identical fares OK')
    ev("s.cities.push('Paris','Tokyo','New York');world()")
    def snap(key):
        p.wait_for_timeout(200)
        p.screenshot(path='/tmp/atlas-'+key+'.png')
    def resize(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(500)
    def tap(sel):
        p.locator(sel).first.tap()
    def overview():
        tap('[aria-label="Världsöversikt"]')
        p.wait_for_timeout(530)
    def zoom():
        return float(p.locator('.stage21').get_attribute('data-zoom'))
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        resize(w,h)
        snap('world-'+str(w))
        assert ev("""() => {
          const marks=[...document.querySelectorAll('.mark21')];
          const names=marks.flatMap(b=>b.dataset.cities.split('|'));
          const tags=[...document.querySelectorAll('.tag21')].map(t=>t.getBoundingClientRect());
          return new Set(names).size===11 && names.length===11 &&
            tags.every((a,i)=>tags.slice(i+1).every(b=>a.bottom<=b.top||a.top>=b.bottom||a.right<=b.left||a.left>=b.right)) &&
            document.querySelector('.atlas21').scrollWidth<=innerWidth &&
            [...document.querySelectorAll('.atlas21 header button,.tools21 button')].every(b=>{
              const r=b.getBoundingClientRect();
              return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            });
        }"""),(w,ev("""()=>[innerWidth,document.querySelector('.atlas21').scrollWidth,
            [...document.querySelectorAll('.mark21')].map(b=>b.dataset.cities),
            [...document.querySelectorAll('.atlas21 header button,.tools21 button')].map(b=>{
              const r=b.getBoundingClientRect();
              return [b.textContent,r.width,r.x,r.y,b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]
            })]"""))
    resize(844,390)
    tap('.group21')
    p.wait_for_timeout(550)
    assert zoom()>1
    snap('europe')
    assert p.locator('[data-cities="Stockholm"]').count()
    x=p.locator('.here21').bounding_box()['x']
    p.mouse.move(350,220);p.mouse.down();p.mouse.move(420,220,steps=6);p.mouse.up()
    p.wait_for_function("x=>document.querySelector('.here21').getBoundingClientRect().x>x+55",arg=x)
    overview()
    assert zoom()==1
    cdp=Gestures(p)
    def touch(kind,spread):
        pts=[dict(x=410+d*spread,y=210,id=i) for i,d in enumerate([-1,1])] if spread else []
        cdp.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=pts))
    touch('touchStart',40)
    for i in [55,80,100]:touch('touchMove',i)
    touch('touchEnd',0)
    p.wait_for_timeout(350)
    assert zoom()>2,zoom()
    overview()
    for b in ['Zooma in','Zooma ut']:
        tap('[aria-label="'+b+'"]');p.wait_for_timeout(480)
        assert (zoom()>1)==(b=='Zooma in')
    print('No overlapping labels, grouping, zoom controls, pan, pinch and overview OK')
    tap('[data-mode="1"]')
    assert ev("document.querySelector('.stage21').dataset.note==='Inga resor ännu'")
    tap('[data-mode="2"]');snap('links')
    tap('[data-mode="0"]')
    for city in ev('playableCities'):
        p.select_option('.atlasPicker',city)
        assert ev("""async()=>{const el=document.querySelector('.atlas21 aside');
          await el.querySelector('img').decode();
          return el.querySelectorAll('dd').length===3&&[...el.querySelectorAll('dd')].every(x=>x.textContent);
        }""")
        assert p.locator('.atlasGo').count()==int(city!='Stockholm')
        tap('.dismiss21')
    tap('[data-cities="Tokyo"]')
    assert 'japan' in p.locator('aside').inner_text().lower()
    snap('card')
    tap('.dismiss21')
    p.select_option('.atlasPicker','Kiruna')
    tap('.atlasGo')
    assert p.locator('.fare21').count()==3
    assert 'Billigast' in p.locator('.fare21').first.inner_text()
    assert 'Snabbast' in p.locator('.fare21').last.inner_text()
    snap('fares')
    p.locator('.fare21').nth(1).tap();snap('ticket')
    before=ev('[s.cash,s.time,s.energy,s.food,s.trips.length]')
    tap('#choices button')
    p.wait_for_timeout(400)
    assert p.locator('.journey21').count()
    a=p.locator('.journey21 img').bounding_box()
    snap('train')
    b=p.locator('.journey21 img').bounding_box()
    assert a!=b
    p.wait_for_function("s.city==='Kiruna' && $('title').textContent.includes('Välkommen')")
    assert ev('[s.cash,s.time,s.energy,s.food,s.trips.length]')==[before[0]-895,before[1]+15,before[2]-8,max(0,before[3]-45),before[4]+1]
    ev("modal.close();world()")
    tap('[data-mode="1"]')
    assert '1' in p.locator('.stage21').get_attribute('data-note')
    p.wait_for_timeout(550)
    assert zoom()>1 and p.locator('[data-cities="Kiruna"]').count()==1
    snap('history')
    p.emulate_media(reduced_motion='reduce')
    ev("routes('Rio')")
    tap('.fare21');tap('#choices button')
    assert ev("s.city==='Rio'&&!$('travelanim')&&s.trips.length===2")
    ev("modal.close();world()")
    tap('[data-mode="1"]');snap('history2')
    ev("routes('Paris');s.cash=1")
    tap('.fare21')
    assert p.locator('#choices button').first.is_disabled()
    ev("modal.close();s.cash=10000;save()")
    print('Three modes, 11 cards, train booking, animation, reduced motion and low balance OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0238cc0')&&keys.includes('globeventure-0210')&&keys.includes('globeventure-0201')}""")
    offline(p,server)
    p.reload();p.click('#resume');ev("world()")
    p.select_option('.atlasPicker','London');tap('.atlasGo');tap('.fare21');tap('#choices button')
    assert ev("s.city==='London'&&s.trips.length===3")
    def to_stockholm():
        ev('modal.close();world()')
        p.select_option('.atlasPicker','Stockholm')
        check_art('.hero21 img','arrivalStockholm',[1400,788])
        p.screenshot(path='/tmp/stockholm-card.png')
        tap('.atlasGo');tap('.fare21');tap('#choices button')
        check_art('.result img','arrivalStockholm',[1400,788])
        p.screenshot(path='/tmp/stockholm-arrival.png')
        assert ev("s.city==='Stockholm' && s.cities.filter(c=>c==='Stockholm').length===1 && $('city').src.endsWith('/map.webp')")
        ev("modal.close();passport()")
        check_art('.cityseal .stampart','stampStockholm',[420,280])
    to_stockholm()
    ev("modal.close();localStorage.removeItem(key);home();setup();$('startcity').value='London';start();s.cash=5000;passport()")
    assert not p.locator('img[src$="stampStockholm.webp"]').count()
    to_stockholm()
    print('Stockholm legacy stamp, locked stamp, offline card, return and first arrival OK')
    assert not errors,errors
    print('Offline atlas, cache upgrade and offline booking OK')
    browser.close()
server.shutdown()
