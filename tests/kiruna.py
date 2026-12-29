"""From repo root, run python tests/kiruna.py with Playwright and Chromium."""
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
    revision='9d8ed63'
    p.goto(url)
    assert '0.19.1' in p.title()
    ev("setup();$('startcity').value='Rio';start();s.records.Linbanan=4;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    revision='8ce70a5'
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    ev("s.city='Kiruna';s.cities.push('Kiruna');s.records.Gruvan=3;save()")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{await caches.open('globeventure-0191');await caches.open('globeventure-0200')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    assert '0.23.8' in p.title()
    assert not errors,errors
    ev("""() => {
      const old=s.cities;
      s.cities=playableCities.filter(n=>n!=='Kiruna');
      if(!tourProgress().includes('klar!'))throw Error('Requires Kiruna');
      s.cities[0]='Kiruna';
      if(tourProgress().includes('klar!'))throw Error('Bonus counted');
      s.cities=old;
    }""")
    assert ev("$('city').src.endsWith('/kiruna.webp')")
    ev("s.city='Rio';s.cities=['Rio'];render()")
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    ev("""checkCity('Kiruna',{sights:kirunaSights,places:kirunaPlaces,jobs:kirunaJobs,startShift:kirunaShift,
      mission1:'anneQuest',mission2:'viktorQuest',work1:'ore',work2:'carving',guide:'Ánnes kulturvandring',
      shops:['Fjällköket','Norrskensfiket','Kiruna vandrarhem'],cost:335,
      oldCities:['Stockholm','London','Paris','Rom','Kairo','Tokyo','Bangkok','Sydney','New York','Rio'],page:5,travelIcon:7,seal:'img[src$="stampKiruna.webp"]'})""")
    assert ev("s.trips.filter(t=>t.mode.startsWith('Nattåg')).map(t=>[t.cost,t.h])")==[[595,15],[895,15]]
    assert ev("tourProgress().includes('10/10')&&tourProgress().includes('bonus')")
    print('Save upgrade, optional bonus, 570 questions, 11 cities, 20 routes, both trains, icons, jobs, quests and economy OK')
    def inspect_kiruna(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.kirunaMap .pin[data-city="Kiruna"]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/kiruna.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/kiruna-map-{w}.png')
        pins=p.locator('.pin[data-city="Kiruna"]:visible')
        titles=['Kirunagruvan','ICEHOTEL i Jukkasjärvi','Kiruna kyrka','Stadshuset Kristallen','Esrange Space Center','Abisko och norrskenet','Lennart Bergström','Elin Lundqvist','Ánne','Viktor Nilsson','Fjällköket','Norrskensfiket','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['lennartBergstrom','elinLundqvist','anneKiruna','viktorNilsson'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',5)")
        ev("""async()=>await document.querySelector('img[src$="stampKiruna.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampKiruna-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Stockholm','Kiruna']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalKiruna.webp')
        p.screenshot(path=f'/tmp/arrivalKiruna-{w}.png')
        ev("modal.close()")

    inspect_kiruna(390,844)
    def tap(sel):
        p.locator(sel).first.tap()
    def choose(i=0):
        tap(f'#choices button:nth-child({i+1})')
    def fit():
        return ev("""() => [...document.querySelectorAll('.task20 button,#choices button')].every(b=>{
          const r=b.getBoundingClientRect();
          const min=b.hasAttribute("data-ice")?14:44;return r.width>=min&&r.height>=min&&r.top>=0&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&
            b.scrollWidth<=b.clientWidth&&b.contains(document.elementFromPoint(r.x+r.width/2,r.bottom-4))&&
            b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        })""")
    def mine():
        for _ in range(4):
            choose()
            assert p.locator('.rails20 .hint20').count()==1
            route=p.locator('.task20 [role=status]').inner_text()[-3:-1]
            tap('[data-switch="'+str('AB'.index(route[0]))+'"]')
            assert route in p.locator('[data-track].hint20').inner_text()
            p.locator('[data-track]').filter(has_text=route).tap()
            choose(1)
            if not p.locator('[data-switch]').count():
                return
        assert not p.locator('[data-switch]').count()
    def carve():
        assert not p.locator('.block20 .hint20').count()
        for i,v in enumerate(p.locator('.model20 span').all()):
            if v.get_attribute('aria-label')=='tomt':
                tap(f'[data-ice="{i}"]')
        choose(1)
        assert p.locator('.reveal235 svg').is_visible()
        choose()
    ev("""() => {
      for(const [limits,tracks,loads] of orePlans)for(const [goal,load] of loads){
        if(!tracks.some(([to,max],i)=>goal===to&&Math.min(max,limits[Math.floor(i/2)])>=load))
          throw Error('Impossible route');
      }
      modal.close();passport('pass',5)
    }""")
    p.screenshot(path='/tmp/k-stamp.png')
    ev("modal.close();oreRound(3,()=>true)")
    tap('[data-switch="0"]')
    tap('[data-track="0"]')
    assert p.locator('#choices button').last.is_disabled()
    ev('modal.close()')
    earned=ev('s.earned')
    for name,solve,job in [('Malmtransporten',mine,'ore'),('ICEHOTELs isateljé',carve,'carving')]:
        tap('[data-place="'+name+'"]')
        choose(1)
        assert 'ändra fritt' in p.locator('#body').inner_text()
        choose()
        if job=='carving':
            solid=ev("[...document.querySelectorAll('.model20 span')].findIndex(x=>x.ariaLabel==='is')")
            tap(f'[data-ice="{solid}"]')
            assert p.locator(f'[data-ice="{solid}"]').is_disabled()
            assert not p.locator('.error20,.ice20 .hint20').count()
            choose()
        for level in range(5):
            solve()
            assert ev("$('title').textContent==='Rätt!'")
            choose()
        ev("modal.close();kirunaShift('"+job+"')")
        assert 'Dagens pass' in p.locator('#body').inner_text()
        ev('modal.close()')
    assert ev('s.earned')==earned+1195
    assert ev("s.records.Gruvan===5 && s.records.Isateljén===5 && s.career.Kultur===100 && s.career.Industri===100")
    print('Mine and ice shifts, invalid route, undo, records, career, pay and daily limits OK')
    ev("async()=>{save();await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0238cc0')&&keys.includes('globeventure-0191')&&keys.includes('globeventure-0200')}""")
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Kiruna' && s.anneQuest && s.viktorQuest && s.records.Gruvan===5")
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.kirunaMap .pin[data-city=Kiruna]').length===14")
        inspect_kiruna(w,h)
        for game in ['oreRound','iceRound']:
            ev(f'{game}(4,()=>true)')
            p.screenshot(path=f'/tmp/k-{game}-{w}.png')
            assert fit(),(w,game,ev("""[...document.querySelectorAll('.task20 button,#choices button')].map(b=>{
              const r=b.getBoundingClientRect();
              return [r.width,r.height,r.y,r.x,b.scrollWidth,b.clientWidth,
                      b.contains(document.elementFromPoint(r.x+r.width/2,r.bottom-4))];
            })"""))
            ev('modal.close()')
    for w,h in [(390,844),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        for i,city in enumerate(ev('playableCities')):
            ev(f"s.city='{city}';render();$('log').textContent=''")
            ev("async()=>await $('city').decode()")
            assert p.locator('#map .pin:visible').count()>0
            assert ev("document.body.scrollWidth<=innerWidth")
            p.screenshot(path=f'/tmp/all201-{w}-{i:02}.png')
    ev("localStorage.removeItem(key);home();setup();$('startcity').value='Kiruna';start()")
    assert ev("s.city==='Kiruna' && s.cities.length===1 && tourProgress().startsWith('0/10')")
    ev("""() => {
      for(const [jobs,shift] of [[tokyoJobs,tokyoShift],[bangkokJobs,bangkokShift],
        [sydneyJobs,sydneyShift],[nyJobs,nyShift],[rioJobs,rioShift]]){
        for(const id of Object.keys(jobs)){
          shift(id);
          const expected=id==='rail'?'ett nytt försök':'två försök';
          if(!$('body').textContent.includes(expected))throw Error(id);
          modal.close();
        }
      }
      const before=JSON.stringify(s);
      for(const id of ['ore','carving']){
        kirunaShift(id);
        $('choices').firstChild.click();
        $('choices').children[id==='ore'?0:1].click();
        modal.close();
        if(JSON.stringify(s)!==before)throw Error('Cancelled shift: '+id);
      }
    }""")
    assert not errors,errors
    print('Offline resume, five touch layouts and new game OK')
    browser.close()
server.shutdown()
