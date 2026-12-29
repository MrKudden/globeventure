"""From repo root, run python tests/collection.py with Playwright and Chromium."""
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
    revision='e276c0b'
    p.goto(url)
    ev("setup();$('startcity').value='London';start();s.records.parcel=15;s.records.Bagagesortering=4;s.food=s.energy=100;s.career.Industri=20;save()")
    previous=ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    p.set_viewport_size(dict(width=844,height=390))
    session=Gestures(p)
    def touch(kind,el=None):
        points=[]
        if el:
            r=el.bounding_box()
            points=[dict(x=r['x']+r['width']/2,y=r['y']+r['height']/2,id=1)]
        session.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=points))
    def drop(rail):
        item=p.wait_for_function("""()=>[...document.querySelectorAll('.cargo[data-type]')].find(el=>{
            const r=el.getBoundingClientRect();return r.left>8&&r.right<innerWidth})""",timeout=6000).as_element()
        tag=item.inner_text().splitlines()
        assert item.evaluate("e=>[...e.querySelectorAll('b,span')].every(x=>x.scrollWidth<=x.parentNode.clientWidth)")
        bins=p.locator('[data-bin]').all()
        if rail:
            expected=['Manuell','kontroll'] if 'saknas' in ' '.join(tag) else tag
            targets=[b for b in bins if b.inner_text().splitlines()==expected]
        else:
            targets=[b for b in bins if b.inner_text().splitlines()[0]==tag[0]]
        assert len(targets)==1,tag
        assert item.bounding_box()['height']>=44
        art=item.query_selector('.freight23').evaluate("e=>e.style.getPropertyValue('--art')")
        touch('Start',item)
        assert p.locator('.floating .freight23').evaluate("e=>e.style.getPropertyValue('--art')")==art
        touch('Move',targets[0])
        touch('End')
        return ' '.join(tag)
    p.locator('[data-place="Postterminalen"]').tap()
    p.get_by_text('Börja sortera').tap()
    earned=ev('s.earned')
    for i in range(10):
        drop(False)
        assert p.locator('[data-stat=good]').inner_text()==str(i+1)
    p.wait_for_function("s.records.parcelCombo===10",timeout=48000)
    assert ev('[s.earned,s.career.Industri,s.records.parcel,s.energy]')==[earned+310,70,15,80]
    print('London 45s, 10 deliveries, combo, legacy record and career OK')
    ev("modal.close();s.city='Tokyo';render();tokyoShift('rail')")
    assert '25 kr och 5 XP per rätt' in p.locator('#body').inner_text()
    p.get_by_text('Börja passet').tap()
    baseline=ev('JSON.stringify(s)')
    ev("modal.close()")
    p.wait_for_timeout(100)
    assert ev('JSON.stringify(s)')==baseline
    ev("tokyoShift('rail')")
    p.get_by_text('Börja passet').tap()
    xp_before=ev('s.xp')
    labels=[]
    for w,h in [(844,390),(932,430),(1440,900),(568,320),(390,844),(320,568)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("""[...document.querySelectorAll('[data-bin]')].every(el=>{
          const r=el.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.bottom<=innerHeight&&r.right<=innerWidth})""")
        labels.append(drop(True))
    assert 'Kod saknas' in labels[3] and 'Stad saknas' in labels[5]
    p.wait_for_function('s.records.Bagagesortering===6',timeout=49000)
    assert ev('[s.earned,s.career.Industri,s.energy]')==[earned+310+6*25+100+5,100,60]
    assert ev('s.xp')==xp_before+6*5
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("""async()=>{
      const cache=await caches.open('globeventure-0238cc0');
      const names=['london-terminal','tokyo-terminal'];
      for(const name of ['parcel','suitcase','postal-bin','baggage-bin']){
        for(const suffix of ['','-2','-3'])names.push(name+suffix);
      }
      for(const name of names){
        const src='assets/sorting/'+name+'.webp';
        if(!await cache.match(src))return false;
        const img=new Image();img.src=src;await img.decode();
        const cutout=!name.endsWith('terminal');
        const w=img.width,h=img.height;
        if(w!==(cutout?(name.includes('bin')?560:360):1920))return false;
        if(h!==(cutout?(name.includes('bin')?280:200):640))return false;
        if(cutout){
          const c=document.createElement('canvas');c.width=w;c.height=h;
          const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
          const pixels=ctx.getImageData(0,0,w,h).data;
          for(let x=0;x<w;x++)for(let y=0;y<h;y++)
            if((x===0||y===0||x===w-1||y===h-1)&&pixels[4*(y*w+x)+3])return false;
        }
      }
      return true;
    }""")
    print('14 original images offline, dimensions and transparent edges OK')
    assert not errors,errors[:3]
    print('Tokyo six bags, both damaged tags, perfect pay, cancellation and six layouts OK')
    browser.close()
server.shutdown()
