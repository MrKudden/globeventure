"""From repo root, run python tests/sorting.py with Playwright and Chromium."""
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
    revision='b30270e'
    p.set_viewport_size(dict(width=844,height=390))
    p.goto(url)
    assert '0.22.0' in p.title()
    ev("setup();$('startcity').value='Stockholm';start();s.records.fish=8;s.career.Industri=35;s.cash=3000;s.food=s.energy=100;save()")
    previous=ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)')==previous
    state='[s.cash,s.earned,s.time,s.energy,s.food,s.xp,s.career.Industri,s.records.fish,s.records.fishCombo]'
    cash,earned,time,_,_,xp,*_=ev(state)
    session=p.context.new_cdp_session(p)
    def touch(kind,point=None):
        session.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[point] if point else []))
    def drop(mode):
        fish=p.wait_for_function("""()=>[...document.querySelectorAll('[data-type].cargo')].find(el=>{
            const r=el.getBoundingClientRect();return r.left>8&&r.right<innerWidth})""").as_element()
        def center(el):
            r=el.bounding_box()
            return dict(x=r['x']+r['width']/2,y=r['y']+r['height']/2,id=1)
        match='[data-bin="'+fish.get_attribute('data-type')+'"]'
        target=center(p.locator('[data-bin]:not('+match+')').first if mode=='bad' else p.locator(match))
        assert fish.bounding_box()['height']>=44
        touch('Start',center(fish))
        assert p.locator('.held').count()
        touch('Move',target)
        touch('Cancel' if mode=='cancel' else 'End')
        assert not p.locator('.floating').count()
    ev('port()')
    p.get_by_text('Börja sortera').tap()
    drop('cancel')
    drop('good')
    drop('bad')
    assert ev("document.querySelector('[data-stat=streak]').textContent")=='0'
    assert ev("document.querySelector('[data-stat=bad]').textContent")=='1'
    p.locator('#modal .close').tap()
    p.wait_for_timeout(100)
    assert ev('JSON.stringify(s)')==previous
    print('Save, cancel and wrong bin OK')
    ev('port()')
    p.get_by_text('Börja sortera').tap()
    start=ev('performance.now()')
    assert not p.locator('[data-bin] img').count()
    def travel():
        return ev("parseFloat(document.querySelector('[data-belt]').style.getPropertyValue('--travel'))/innerWidth")
    def speed():
        t,x=ev('performance.now()'),travel()
        p.wait_for_timeout(800)
        return (travel()-x)*1000/(ev('performance.now()')-t)
    p.wait_for_selector(".cargo[data-type]",state="attached")
    early=speed()
    for i in range(10):
        drop('good')
        assert p.locator('[data-stat=streak]').inner_text()==str(i+1)
    for w,h in [(568,320),(932,430),(390,844),(1440,900),(844,390)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(150)
        assert ev("""[...document.querySelectorAll('[data-bin],.harbour23 header')].every(e=>{
          const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})""")
    print('Ten correct, five layouts OK')
    p.wait_for_function("Number(document.querySelector('[data-stat=seconds]').textContent)<=6",timeout=42000)
    late=speed()
    print('Belt widths per second',early,late)
    assert .12<early<.18 and late>early*1.35
    p.wait_for_function('s.cash>3000',timeout=9000)
    assert 44500<ev('performance.now()')-start<46500
    result=[3310,earned+310,time+4,80,88,xp+50,85,10,10]
    assert ev(state)==result,ev(state)
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev(state)==result
    ev('fishShift()')
    p.wait_for_selector('.cargo')
    assert ev('''async()=>Promise.all(['salmon','herring','cod','belt','belt-full','stockholm-harbour','crate'].map(async name=>{
        const url='assets/sorting/'+name+'.webp'
        const cache=await caches.open('globeventure-0232b')
        if(!await cache.match(url))throw Error(url)
        const img=new Image();img.src=url;await img.decode();return img.naturalWidth
    }))''')==[320,320,320,128,1500,1920,560]
    assert not errors,errors[:3]
    print('45 seconds, payout, career, records, offline OK')
    browser.close()
server.shutdown()
