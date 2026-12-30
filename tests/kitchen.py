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
      const m=serviceShift25(romeService25,()=>0);
      m.advance(0);
      if(m.state.orders.length!==2)throw Error('Start');
      m.advance(18000);
      m.advance(39000);
      const c=m.state.orders[3],end=c.end;
      const [a,b,d]=c.products;
      if(c.products.length!==3||m.drop(b,c.id)!=='wrong'||c.end!==end-1400||c.index)throw Error('Order');
      if(m.drop(a,c.id)!=='checked'||m.drop(b,c.id)!=='checked'||m.drop(d,c.id)!=='served')throw Error('Serve');
      m.advance(41000);
      if(!m.state.missed||m.state.orders[3].id===c.id||m.drop(a,c.id))throw Error('Replacement');
      if(m.advance(60000)||m.drop(a,m.state.orders[3].id))throw Error('End');
      window.ms=0;performance.now=()=>ms
    }""")
    p.set_viewport_size(dict(width=844,height=390))
    p.locator('#testGames button').last.tap()
    p.locator('#choices button').first.tap()
    before=ev('[s.cash,s.earned,s.time,s.xp,s.energy,s.career.Restaurang||0]')
    g=Gestures(p)
    def advance(t):
        ev(f'ms={t}')
        ev('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
    def drag(name,guest):
        def point(loc):
            b=loc.bounding_box()
            return dict(x=b['x']+b['width']/2,y=b['y']+b['height']/2)
        src=point(p.locator('[data-product]').filter(has_text=name))
        dest=point(guest)
        for t,pts in [('touchStart',[src]),('touchMove',[dest]),('touchEnd',[])]:
            g.send('Input.dispatchTouchEvent',dict(type=t,touchPoints=pts))
    guests=p.locator('[data-guest]')
    assert guests.count()==2
    first=guests.first
    def order(guest):
        return guest.locator('span').evaluate_all('els=>els.map(e=>e.ariaLabel||e.getAttribute("aria-label"))')
    drag(order(guests.last)[0],first)
    assert guests.count()==2 and 'reject25' in first.get_attribute('class')
    drag(order(first)[0],first)
    assert guests.count()==1
    advance(1300)
    assert guests.count()==2
    for t in (18000,20000,38000,39000,41000):
        advance(t)
    assert guests.count()==4
    for w,h in [(568,320),(844,390)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("""()=>[...document.querySelectorAll('[data-guest],[data-product]')].every(b=>{
           const r=b.getBoundingClientRect();
           return r.width>=44&&r.height>=44&&r.x>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&
            b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        })"""),w
        p.screenshot(path=f'/tmp/service-{w}.png')
    items=order(guests.last)
    assert len(items)>=2
    drag(items[0],guests.last)
    assert p.locator('.checked25').count()==1
    for item in items[1:]:
        drag(item,guests.last)
    assert guests.count()==3
    advance(60001)
    p.wait_for_function("!document.querySelector('.service25')")
    after=ev('[s.cash,s.earned,s.time,s.xp,s.energy,s.career.Restaurang]')
    assert [a-b for a,b in zip(after,before)]==[100,100,4,10,-20,10],(before,after)
    assert ev("s.records['Kök · Rom']===2")
    assert not errors,errors
    print('Service, guest rotation, order, touch, pay and normal mode OK')
    browser.close()
