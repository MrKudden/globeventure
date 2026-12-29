"""Kitchen shifts with real touch actions and a controlled performance clock."""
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
    p.goto(url)
    assert '0.25.1' in p.title()
    ev("setup();start();s.city='Rom';render();romeTrattoria13()")
    assert p.locator('#choices button').all_text_contents()==['Restaurangjobb','Baka pizza','Ät pizza · 95 kr']
    assert ev("developerGames.Rom.length===1 && developerGames.Rom[0][1]===pizzaShift13")
    ev("modal.close();kitchen25.open()")
    assert ev("!modal.open")
    p.goto(url+'?test=1')
    ev("setup();start();sound12.set('muted',true);s.city='Rom';render();developerMenu()")
    assert ev("Object.keys(developerGames).filter(c=>developerGames[c].some(([n])=>n.includes('prototyp'))).join()==='Rom'")
    ev("""()=>{
      for(const r of pizzaMenu25){
        const m=kitchenShift25();m.advance(0);m.state.orders[0].recipe=r;
        for(const i of r[1])m.drop('i'+i,'0');
        if(m.drop('0','oven')!=='bake'||m.drop('oven','c1'))throw Error('Raw');
        m.advance(2200);
        if(m.drop('oven','c1')!=='served'||m.state.served!==1)throw Error(r[0]);
        if(m.advance(60000)||m.drop('i1','0'))throw Error('End');
      }
      const m=kitchenShift25();m.advance(0);m.advance(11000);m.advance(25000);
      if(!m.state.missed)throw Error('Expiry');
      window.ms=0;performance.now=()=>ms
    }""")
    p.set_viewport_size(dict(width=844,height=390))
    p.locator('#testGames button').last.tap()
    assert p.locator('.recipes25 article').count()==6
    p.locator('#choices button').first.tap()
    assert not p.locator('.recipes25').count()
    before=ev('[s.cash,s.earned,s.time,s.xp,s.energy,s.career.Restaurang||0]')
    g=Gestures(p)
    def zone(id):
        return p.locator('[data-zone="'+str(id)+'"]')
    def point(id):
        b=zone(id).bounding_box()
        assert b['width']>=44 and b['height']>=44,b
        return dict(x=b['x']+b['width']/2,y=b['y']+b['height']/2)
    def drag(a,b):
        src,dest=point(a),point(b)
        for t,pts in [('touchStart',[src]),('touchMove',[dest]),('touchEnd',[])]:
            g.send('Input.dispatchTouchEvent',dict(type=t,touchPoints=pts))
    def advance(t):
        ev(f'ms={t}')
        ev('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
    def recipe(id):
        return ev("id=>pizzaMenu25.find(r=>r[0]===document.querySelector('[data-zone='+id+'] b').textContent)[1]",id)
    def prepare(customer,board):
        for i in recipe(customer):
            drag('i'+i,board)
    drag('i5',0)
    assert zone(0).locator('.t5').count()==1,errors
    zone(0).tap()
    assert not zone(0).locator('.t5').count()
    advance(11000)
    prepare('c1',0)
    prepare('c2',1)
    p.screenshot(path='/tmp/roma-prep.png')
    drag(0,'oven')
    drag(1,'oven')
    assert zone(1).locator('.layer25').count()>=3
    advance(12100)
    assert zone('oven').get_attribute('data-stage')=='baking'
    p.screenshot(path='/tmp/roma-baking.png')
    advance(14100)
    assert zone('oven').get_attribute('data-stage')=='ready'
    p.screenshot(path='/tmp/roma-ready.png')
    drag('oven','c2')
    assert zone('oven').get_attribute('data-stage')=='ready'
    drag('oven',0)
    drag(1,'oven')
    drag(0,'c1')
    assert not zone('c1').count()
    advance(22200)
    assert zone('oven').get_attribute('data-stage')=='burnt'
    p.wait_for_timeout(520)
    p.screenshot(path='/tmp/roma-burnt.png')
    advance(24000)
    assert zone('oven').get_attribute('data-stage')=='empty'
    for t in (29000,34500,38200,41200):
        advance(t)
    ids=ev("[...document.querySelectorAll('.guests25>[data-zone]')].map(e=>e.dataset.zone)")
    assert len(ids)==3,ids
    prepare(ids[0],0)
    prepare(ids[1],1)
    drag(0,"oven")
    drag("i0",0)
    drag("i1",0)
    advance(42200)
    for w,h in [(568,320),(844,390),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("""()=>[...document.querySelectorAll('[data-zone]')].every(b=>{
           const r=b.getBoundingClientRect();
           return r.width>=44&&r.height>=44&&r.x>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&
            b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        })"""),w
        p.screenshot(path=f'/tmp/roma-{w}.png')
    advance(60001)
    p.wait_for_function("!document.querySelector('.pizzeria25')")
    after=ev('[s.cash,s.earned,s.time,s.xp,s.energy,s.career.Restaurang]')
    assert [a-b for a,b in zip(after,before)]==[50,50,4,5,-20,5],(before,after)
    assert ev("s.records['Kök · Rom']===1")
    ev("modal.close();romeTrattoria13()")
    assert p.locator('#choices button').count()==4
    assert not errors,errors
    print('All recipes, parallel prep, corrections, oven, wrong guest, serving, burn, hit targets and pay OK')
    browser.close()
