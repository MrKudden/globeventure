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
    assert '0.25.0' in p.title()
    ev("""setup();start();s.records.Bageriet=90;s.records.Pizzabagare=75;
       s.records.Sushiservice=4;save();sound12.set('muted',true)""")
    cities=ev('Object.keys(kitchens25)')
    assert len(cities)==6
    # Drive a range of random queues without real-time sleeps.
    ev("""()=>{
      for(const shop of Object.values(kitchens25)){
        const names=new Set(),recipes=new Set(),first=new Set();
        for(const [name,ids] of shop.menu){
          names.add(name);recipes.add(ids);
          const m=kitchenShift25(shop.menu);
          m.advance(0);m.state.orders[0].recipe=[name,ids];
          for(const id of [...ids].reverse())m.act('item',+id);
          if(!m.act('serve')||m.state.served!==1)throw Error(name);
        }
        if(names.size!==6||recipes.size!==6)throw Error(shop.title);
        for(let i=0;i<30;i++){
          const m=kitchenShift25(shop.menu);
          m.advance(0);first.add(m.state.orders[0].recipe[0]);
          for(let t=0;t<60000;t+=250){
            m.advance(t);
            const q=m.state.orders;
            if(!q.length||q.length>1+Math.floor(t/20000)||new Set(q.map(o=>o.recipe)).size!==q.length)
              throw Error('Queue '+t);
          }
          if(!m.state.missed||m.advance(60000))throw Error('Timeout');
        }
        if(first.size<2)throw Error('No rotation');
      }
    }""")
    for city,opener in zip(cities,['parisBakery()','romeTrattoria13()',*[
        group+'.find(x=>x.name===kitchens25[s.city].place).open()'
        for group in ['tokyoPlaces','bangkokPlaces','nyPlaces','rioPlaces']]],strict=True):
        ev('modal.close();s.city='+repr(city)+';render();'+opener)
        p.locator('#choices button').filter(has_text='Kökspass').tap()
        assert p.locator('.recipes25 article').count()==6
    ev('modal.close();save()')
    regular=ev('localStorage.getItem(key)')
    p.goto(url+'?test=1')
    ev("setup();start();developerMenu()")
    assert ev('developerMode') and p.locator('#testKitchens button').count()==6
    ev("""window.ms=0;performance.now=()=>ms""")
    for i,city in enumerate(cities):
        w,h=[(844,390),(568,320),(667,375),(812,375),(844,390),(896,414)][i]
        p.set_viewport_size(dict(width=w,height=h))
        ev('developerMenu()')
        p.locator('#testKitchens button').nth(i).tap()
        assert ev('s.city')==city
        before=ev('[s.earned,s.cash,s.xp,s.time,s.energy,s.career[kitchens25[s.city].career||"Restaurang"]||0]')
        p.locator('#choices button').first.tap()
        assert not p.locator('.recipes25').count()
        ev('ms+=18100')
        p.wait_for_function("document.querySelector('[data-select]').dataset.select==='2'")
        ev('ms+=3900')
        p.wait_for_function("document.querySelectorAll('[data-select]').length===2")
        p.locator('.pantry25 button').first.tap()
        p.locator('#plate25 button').first.tap()
        assert ev("document.querySelector('[data-serve]').disabled")
        p.locator('.pantry25 button').first.tap()
        p.locator('[data-serve]').tap()
        assert 'Fel' in p.locator('#feedback25').inner_text()
        p.locator('[data-select]').nth(1).tap()
        assert p.locator('#plate25 button').count()==0
        p.locator('[data-select]').first.tap()
        assert p.locator('#plate25 button').count()==1
        p.locator('#plate25 button').first.tap()
        ids=ev("kitchens25[s.city].menu.find(r=>r[0]===document.querySelector('#orders25 b').textContent)[1]")
        for item in ids:
            p.locator('.pantry25 button').nth(int(item)).tap()
        p.locator('[data-serve]').tap()
        assert p.locator('#score25').inner_text()=='1 klara'
        for delta in [14000,5000,3500,3500]:
            ev(f'ms+={delta}')
            p.wait_for_function("document.querySelector('.kitchen25 time').textContent===Math.ceil((60000-ms%61000)/1000)+' s'")
        p.wait_for_function("document.querySelectorAll('[data-select]').length===3")
        assert ev("""()=>[...document.querySelectorAll('.kitchen25 button')].every(b=>{
          const r=b.getBoundingClientRect();
          return r.width>=44&&r.height>=44&&r.top>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&
            b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        })"""),city
        ev('ms+=13000')
        p.wait_for_function("!document.querySelector('.kitchen25')")
        after=ev('[s.earned,s.cash,s.xp,s.time,s.energy,s.career[kitchens25[s.city].career||"Restaurang"]]')
        assert [x-y for x,y in zip(after,before)]==[50,50,5,4,-20,5],(city,before,after)
        assert ev("s.records['Kök · '+s.city]===1")
        print(city,'OK')
    assert ev("localStorage.getItem('globeventure-v01')")==regular
    ev('developerMenu()')
    p.locator('#testKitchens button').first.tap()
    p.locator('#choices button').first.tap()
    earned=ev('s.earned')
    ev('modal.close();ms+=61000')
    p.wait_for_timeout(150)
    assert ev('s.earned')==earned
    p.goto(url)
    p.click('#resume')
    assert ev('s.records.Bageriet===90&&s.records.Pizzabagare===75&&s.records.Sushiservice===4')
    assert not errors,errors
    print('Rotation, persistence, older records, test isolation and cancellation OK')
    browser.close()
