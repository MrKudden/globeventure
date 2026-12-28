"""From repo root, run python tests/balance.py with Playwright and Chromium."""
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

    p.set_viewport_size(dict(width=844,height=390))
    p.goto(url)
    ev('setup();start()')
    for level in range(5):
        for variant in [0,1]:
            ev("""([level,v])=>{
              const rnd=Math.random;
              try{
                Math.random=()=>v*.9;
                window.points=-1;
                iceRound(level,()=>window.submitted=true,x=>window.points=x);
              }finally{Math.random=rnd}
            }""",[level,variant])
            assert p.locator('.block20 .hint20').count()==0
            assert p.locator('.block20 button').first.bounding_box()['width']>=44
            ev("""()=>{
              const cells=[...document.querySelectorAll('.block20 button')];
              const model=[...document.querySelectorAll('.model20 span')];
              const keep=i=>model[i].ariaLabel==='is';
              const mistake=cells.find((_,i)=>keep(i));
              if(!mistake)throw Error('Missing solid ice');
              window.submitted=false;
              if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
                mistake.click();
                if(!document.querySelector('.block20 i'))throw Error('No chips');
                $('choices').firstChild.click();
              }
              cells.forEach((b,i)=>{if(!keep(i))b.click()});
              $('choices').lastChild.click();
            }""")
            assert p.locator('.reveal235').is_visible() and ev('!submitted')
            p.locator('#choices button').first.click()
            assert ev('submitted && points===(matchMedia("(prefers-reduced-motion: reduce)").matches?20:15)')
            ev("modal.close()")
    print('All ten models, undo, precision and reveal OK')
    ev("window.frames235=[]; window.requestAnimationFrame=f=>frames235.push(f);window.t235=0;performance.now=()=>t235")
    for start in ['fishShift()', 'terminalShift(false,"post","parcel")', 'terminalShift(true,"rail","Bagagesortering")']:
        ev("modal.close();frames235=[];t235=0;"+start)
        counts=ev("""()=>{
          const arrivals=[],seen=new Set();
          let simultaneous=0;
          for(t235=0;t235<45000;t235+=20){
            frames235.splice(0).forEach(f=>f(t235));
            const items=[...document.querySelectorAll('.cargo[data-type]')];
            simultaneous=Math.max(simultaneous,items.length);
            let edge=Infinity;
            for(const item of items){
              const r=item.getBoundingClientRect();
              if(r.right>edge+.5)throw Error('Overlapping hit areas');
              edge=r.left;
              if(!seen.has(item)){arrivals.push(t235);seen.add(item)}
            }
          }
          if(!document.querySelector('[data-belt]'))throw Error('Ended early');
          frames235.splice(0).forEach(f=>f(t235));
          if(document.querySelector('[data-belt]'))throw Error('Did not finish');
          return [arrivals.length,arrivals.filter(t=>t<10000).length,
            arrivals.filter(t=>t>35000).length,simultaneous,
            new Set(arrivals.slice(1).map((t,i)=>t-arrivals[i])).size];
        }""")
        print(start,counts)
        total,early,late,peak,variation=counts
        assert total>42 and late>early and peak>=3 and variation>=5
    # Compare identical arrivals at two reaction times. Real pointer drags
    # are covered separately in collection.py and sorting.py.
    scores=ev("""()=>{
      const random=Math.random;
      function simulate(reaction){
        let seed=23,ready=0;
        Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
        modal.close();frames235=[];t235=0;
        const before=s.xp;
        fishShift();
        for(;t235<=45000;t235+=20){
          frames235.splice(0).forEach(f=>f(t235));
          if(t235<ready)continue;
          const el=document.querySelector('.cargo[data-type]');
          if(!el||el.getBoundingClientRect().left<5)continue;
          const bin=document.querySelector('[data-bin="'+el.dataset.type+'"]').getBoundingClientRect();
          el.setPointerCapture=()=>{};
          const point={pointerId:12,button:0,clientX:bin.x+bin.width/2,clientY:bin.y+bin.height/2,preventDefault(){}};
          el.onpointerdown(point);
          el.onpointerup(point);
          ready=t235+reaction;
        }
        return (s.xp-before)/5;
      }
      try{return [simulate(1150),simulate(500)]}finally{Math.random=random}
    }""")
    print('Correct at 1150 ms and 500 ms',scores)
    assert 0<scores[0]<scores[1] and scores[1]>38
    assert not errors,errors[:3]
    browser.close()
server.shutdown()
