"""From repo root, run python tests/rio.py with Playwright and Chromium."""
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
    revision='cb3f0c3'
    p.goto(url)
    assert '0.18.1' in p.title()
    ev("setup();$('startcity').value='New York';start();s.records.Broadway=4;s.career.Restaurang=70;save()")
    previous=ev('JSON.stringify(s)')
    revision='01a8e40'
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    ev("s.city='Rio';s.cities.push('Rio');s.records.Linbanan=4;save()")
    previous=ev('JSON.stringify(s)')
    ev("async()=>{await caches.open('globeventure-0190');const c=await caches.open('globeventure-0181');await c.add('./newyork-games.js?v=0181')}")
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    assert '0.25.1' in p.title()
    assert ev("$('city').src.endsWith('/rio.webp')")
    ev("s.city='New York';s.cities=['New York'];render()")
    p.add_script_tag(content=Path('tests/tokyo-flows.js').read_text())
    ev("""checkCity('Rio',{sights:rioSights,places:rioPlaces,jobs:rioJobs,startShift:rioShift,
      mission1:'antonioQuest',mission2:'camilaQuest',work1:'rioSamba',work2:'rioLift',guide:'Antônios stadsarkiv',
      shops:['Camilas gatukök','Strandkiosken i Rio','Rio vandrarhem'],cost:335,
      oldCities:['Stockholm','London','Paris','Rom','Kairo','Tokyo','Bangkok','Sydney','New York'],page:4,seal:'img[src$="stampRio.webp"]'})""")
    print('v0.18.1 save, 570 questions, 10 cities, 18 routes, stamp, icons, jobs, quests and economy OK')

    def inspect_rio(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        ev("modal.close(); $('log').textContent='';document.activeElement.blur()")
        ev("async()=>await $('city').decode()")
        assert ev("""() => {
          const map=$('city').getBoundingClientRect();
          const buttons=[...document.querySelectorAll('.rioMap .pin[data-city="Rio"]')];
          const points=buttons.map(b=>b.getBoundingClientRect());
          return $('city').src.endsWith('/rio.webp') && points.length===14 &&
            points.every((a,i)=>a.left>=map.left && a.right<=map.right && a.top>=map.top && a.bottom<=map.bottom &&
            a.width>=34 && points.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>=a.width));
        }"""), (w,h)
        p.screenshot(path=f'/tmp/rio-map-{w}.png')
        pins=p.locator('.pin[data-city="Rio"]:visible')
        titles=['Kristusstatyn','Sockertoppen','Copacabana','Escadaria Selarón','Maracanãstadion','Jardim Botânico','Rafael Costa','Beatriz Almeida','Antônio Ferreira','Camila Santos','Camilas gatukök','Strandkiosken i Rio','Vandrarhem','Världsatlas']
        for i,title in enumerate(titles):
            b=pins.nth(i)
            if w<=844:
                b.tap()
            else:
                b.click()
            assert ev("$('title').textContent")==title,(w,h,title)
            if 6<=i<=9:
                art=['rafaelCosta','beatrizAlmeida','antonioFerreira','camilaSantos'][i-6]
                assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/'+art+'.webp')
                p.screenshot(path=f'/tmp/{art}-{w}.png')
            ev('modal.close()')
        ev("passport('pass',4)")
        ev("""async()=>await document.querySelector('img[src$="stampRio.webp"]').decode()""")
        p.screenshot(path=f'/tmp/stampRio-{w}.png')
        ev("""() => {
          const saveState=JSON.stringify(s);
          s.cash+=6000;
          for(const city of ['Kairo','Rio']){
            modal.close();routes(city);
            for(let step=0;step<3;step++) $('choices').firstChild.click();
          }
          s=JSON.parse(saveState);render();
        }""")
        assert ev("async()=>{const img=$('body').querySelector('img');await img.decode();return img.src}").endswith('/arrivalRio.webp')
        p.screenshot(path=f'/tmp/arrivalRio-{w}.png')
        ev("modal.close()")

    inspect_rio(390,844)
    def tap(selector):
        p.locator(selector).first.tap()
    def choose(i=0):
        tap(f'#choices button:nth-child({i+1})')
    def shift(samba):
        name='Rafaels sambaskola' if samba else 'Beatriz linbanestation'
        tap(f'[data-place="{name}"]')
        choose(1)
        choose()
    def fit():
        return ev("""() => [...document.querySelectorAll('.task19 button,#choices button')].every(b=>{
            const r=b.getBoundingClientRect();
            return r.height>=44 && r.width>=44 && r.top>=0 && r.bottom<=innerHeight &&
              b.scrollWidth<=b.clientWidth && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        })""")
    def samba_free():
        choose(1)
        for _ in range(p.locator('[data-note]').count()):
            symbol=p.locator('.now19').inner_text()
            p.locator('.pads19 button').filter(has_text=symbol).tap()
    def cabin():
        for _ in range(10):
            if p.locator('#choices button').last.is_enabled():
                choose(2)
                return
            choose(1)
            hint=p.locator('.cabin19 [role=status]').inner_text()
            tap('[data-group="'+hint[-2]+'"]')
        raise AssertionError('No plan')
    ev("passport('pass',4)")
    p.screenshot(path='/tmp/rio-pass.png')
    ev('modal.close()')
    earned=ev('s.earned')
    shift(True)
    assert ev('samba238.prepare()')
    ev("""()=>{
      window.hits=[];window.sync=[];
      const proto=AudioBufferSourceNode.prototype,original=proto.start;
      proto.start=function(when,offset){
        if(this.buffer&&Math.abs(this.buffer.duration-4.72)<.01)
          hits.push([when,Math.round(offset*1000),this.context.currentTime]);
        return original.apply(this,arguments)
      };
      const animate=Element.prototype.animate;
      Element.prototype.animate=function(...args){
        if(this.matches('.pads19 [data-drum] i')){
          const note=document.querySelector('.now19');
          sync.push([performance.now(),+this.parentNode.dataset.drum,Number(note?.dataset.note)]);
        }
        return animate.apply(this,args)
      };
    }""")
    choose()
    assert p.locator('[data-drum]').first.is_disabled()
    p.wait_for_function("!document.querySelector('#choices button').disabled",timeout=9000)
    beats=ev('sync')
    assert len(beats)==4 and all(i==j for _,i,j in beats),beats
    leads=[row for row in ev('hits') if row[1]<3005]
    assert [r[1] for r in leads]==[[0,1440,1935][i] for _,i,_ in beats]
    assert {3005,3345,3585,4015,4325}.issubset({r[1] for r in ev('hits')})
    jitter=max(abs(t-beats[0][0]-1100*k) for k,(t,_,_) in enumerate(beats))
    drift=max(abs((r[0]-leads[0][0])*1000-i*1100) for i,r in enumerate(leads))
    print('Preview max visual/audio deviation (ms)',jitter,drift)
    assert jitter<100 and drift<100
    ev("sound12.set('muted',true);hits.length=0")
    for _ in range(5):
        samba_free()
        assert ev("$('title').textContent==='Rätt!'"),(errors,p.locator("#modal").inner_text())
        choose()
    assert ev('hits.length===0')
    ev("modal.close();sound12.set('muted',false)")
    shift(False)
    for i in range(5):
        if not i:
            p.locator('[data-group]').filter(has_text='Praia').tap()
            assert 'Fel mål' in p.locator('.cabin19 [role=status]').inner_text()
            assert p.locator('#choices button').last.is_disabled()
        if i==2:
            for n in ['177','156']:
                p.locator('[data-group]').filter(has_text=n).tap()
            assert 'tungt' in p.locator('.cabin19 [role=status]').inner_text()
            assert p.locator('#choices button').last.is_disabled()
            choose()
        cabin()
        assert ev("$('title').textContent==='Rätt!'"),(errors,p.locator("#modal").inner_text())
        choose()
    assert ev('s.earned')==earned+1200
    assert ev("s.records.Sambaskolan===5 && s.records.Linbanan===5 && s.career.Kultur===100 && s.career.Industri===100")
    ev("modal.close();rioShift('rioLift')")
    assert 'Dagens pass' in p.locator('#body').inner_text()
    ev("modal.close();s.time+=24;s.energy=s.food=100;render();save()")
    shift(True)
    first=ev("document.querySelector('[data-note]').dataset.note")
    for _ in range(2):
        choose(1)
        tap(f'[data-drum="{1-int(first)}"]')
    assert 'Nästa gång' in p.locator('#title').inner_text()
    ev('modal.close()')
    assert ev('s.earned')==earned+1200
    ev("hits.length=0;window.timed=false;rioBeatRound(0,ok=>window.timed=ok)")
    choose(2)
    for i in range(4):
        p.wait_for_function("document.querySelector('.now19:not([hidden])')")
        tap('[data-drum="'+ev("document.querySelector('.now19:not([hidden])').dataset.note")+'"]')
    p.wait_for_function('window.timed')
    live=[row for row in ev('hits') if row[1]<3005]
    assert len(live)==4 and all(abs(t-now)<.03 for t,_,now in live),live
    ev('modal.close()')
    # Advance a deterministic frame clock through a whole paid shift, including rests.
    ev("""()=>{
      const now=performance.now,raf=requestAnimationFrame,random=Math.random;
      let t=1000,frame;
      try{
        performance.now=()=>t;window.requestAnimationFrame=f=>frame=f;Math.random=()=>.1;
        const before=s.earned;
        rioShift('rioSamba');$('choices').firstChild.click();
        for(let i=0;i<5;i++){
          $('choices').lastChild.click();
          const start=t+2600;
          let k=0;
          for(const cell of document.querySelectorAll('[data-note]')){
            t=start+(k+Math.max(0,k-1)*(i>=2?1:0))*[1100,1000,910,830,760][i];
            frame();
            if(!cell.classList.contains('now19'))throw Error('Timing '+i);
            document.querySelector('[data-drum="'+cell.dataset.note+'"]').click();k++;
          }
          if($('title').textContent!=='Rätt!')throw Error('Round '+i);
          $('choices').firstChild.click();
        }
        if(s.earned!==before+630||s.records.rioCombo!==8||s.records.rioTimingMs!==0)throw Error('Combo payout');
        for(let i=0;i<5;i++)if(JSON.stringify(rioSequence(i,s.rioPatterns[i]))===s.rioPatterns[i])throw Error('Repeated rhythm');
      }finally{performance.now=now;window.requestAnimationFrame=raf;Math.random=random;modal.close()}
    }""")
    # Enumerate independently and submit every valid plan, including both level-five solutions.
    from itertools import combinations
    for level,(goal,places,limit,groups) in enumerate(ev('rioLoads')):
        plans=[plan for n in range(1,len(groups)+1) for plan in combinations(groups,n)
               if all(g[0]==goal for g in plan) and sum(g[1] for g in plan)==places and sum(g[2] for g in plan)<=limit]
        assert len(plans)==[1,1,1,1,2][level]
        for plan in plans:
            ev(f'window.ok=false;rioCabinRound({level},v=>window.ok=v)')
            for _,_,kg in plan:
                p.locator('[data-group]').filter(has_text=str(kg)+' kg').tap()
            choose(2)
            assert ev('window.ok')
            ev('modal.close()')
    print('Muted and timed rhythms, preview, six cabin solutions, weight, retry, pay and daily limits OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    assert ev("""async()=>{const keys=await caches.keys();return keys.includes('globeventure-0251rs') && keys.includes('globeventure-0190') && keys.includes('globeventure-0181')}""")
    p.on('requestfailed',lambda r:print('Offline request failed',r.url,r.failure))
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("""async()=>{
      for(const [name,w,h] of [['school',1774,887],['instruments',1536,512]]){
        const img=new Image();img.src='assets/samba/'+name+'.webp';await img.decode();
        if(img.width!==w||img.height!==h)return false;
      }
      return samba238.prepare()
    }""")
    assert ev("s.city==='Rio' && s.antonioQuest && s.camilaQuest && s.records.Linbanan===5")
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth<=innerWidth && document.querySelectorAll('.rioMap .pin[data-city=Rio]').length===14")
        inspect_rio(w,h)
        for game in ['rioBeatRound','rioCabinRound']:
            ev(f'{game}(4,()=>true)')
            p.screenshot(path=f'/tmp/{game}-{w}.png')
            assert fit(),(w,game)
            if game=='rioBeatRound':
                samba_free()
            else:
                cabin()
            ev('modal.close()')
    ev("localStorage.removeItem(key);home();setup();$('startcity').value='Rio';start()")
    assert ev("s.city==='Rio' && s.cities.length===1")
    assert not errors,errors
    print('Offline upgrade, resume, five touch layouts and new game OK')
    browser.close()
server.shutdown()
