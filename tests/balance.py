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
    assert ev("""()=>{
      const models=iceModels.flat(), shapes=new Set(),names=new Set();
      for(const [name,...rows] of models){
        const w=rows[0].length,h=rows.length;
        if(w<5||h<5||w>12||h>12||rows.some(r=>r.length!==w||!/^[01]+$/.test(r)))return false;
        const cells=new Set([...rows.join('')].flatMap((v,i)=>v==='1'?[i]:[]));
        if(!cells.size||cells.size===w*h)return false;
        const queue=[cells.values().next().value];
        for(const i of queue)if(cells.delete(i)){
          queue.push(i-w,i+w);
          if(i%w)queue.push(i-1);
          if(i%w<w-1)queue.push(i+1);
        }
        if(cells.size)return false;
        shapes.add(rows.join('/'));names.add(name);
      }
      return names.size===60&&shapes.size===60&&iceModels.length===5&&iceModels.every(g=>g.length===12);
    }""")
    ev("delete s.iceCollection;save();resume();passport('ice')")
    assert '0/60' in p.locator('.album236').inner_text()
    ev('modal.close()')
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        clipped=ev("""()=>{const rnd=Math.random;try{return iceModels.flatMap((group,i)=>group.map((m,j)=>{
            Math.random=()=>(j+.1)/12;
            iceRound(i,()=>{});
            const b=document.querySelectorAll('.block20 button');
            const off=[b[0],b[b.length-1],document.querySelector('.zoom236'),$('choices').lastChild].some(el=>{
              const r=el.getBoundingClientRect();
              return !el.contains(document.elementFromPoint(r.x+r.width/2,r.bottom-4))||r.width<14;
            });
            modal.close();return off?m[0]:null;
        })).filter(Boolean)}finally{Math.random=rnd}}""")
        assert not clipped,(w,h,clipped)
    p.set_viewport_size(dict(width=844,height=390))
    for level in range(5):
        for variant in range(12):
            ev("""([level,v])=>{
              const rnd=Math.random;
              try{
                Math.random=()=>v/12;
                window.points=-1;
                iceRound(level,()=>window.submitted=true,x=>window.points=x);
              }finally{Math.random=rnd}
            }""",[level,variant])
            assert p.locator('.block20 .hint20').count()==0
            assert ev("document.querySelector('.pan236').scrollWidth<=document.querySelector('.pan236').clientWidth+1")
            if level==4 and variant==0:
                p.locator('.zoom236').tap()
                assert p.locator('.block20 button').first.bounding_box()['width']>=44
                p.locator('.block20 button').last.tap()
                p.wait_for_function("parseFloat(document.querySelector('.frame236').style.left)>0 && parseFloat(document.querySelector('.frame236').style.top)>0")
                assert p.locator('.block20 button').last.is_disabled()
                p.locator('#choices button').first.tap()
                p.locator('.zoom236').tap()
                ev("modal.close()")
                ev("iceRound(4,()=>window.submitted=true,x=>window.points=x)")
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
    assert ev('Object.keys(s.iceCollection).length')==60
    ev("""()=>{
      const name=chooseIce(0)[0];
      collectIce(name,8,0);collectIce(name,8,2);
      resume();
      const entry=s.iceCollection[name];
      if(entry.best!==100||entry.count!==3||!entry.perfect)throw Error('Precision record');
      passport('ice',4);
    }""")
    assert p.locator('.cards236 svg').count()==12 and '60/60' in p.locator('.album236').inner_text()
    assert ev("""()=>{
      const rnd=Math.random;
      try{
        Math.random=()=>.5;
        return [0,.5,1].every(f=>Math.abs(conveyorSpeed(f)*1000-(.34+.24*f))<1e-8 &&
          arrivalDelay(f)===750-350*f && tokyoSpeed(f)===(.19+.43*f**1.35)/1000 && tokyoDelay(f)===1250-880*f);
      }finally{Math.random=rnd}
    }""")
    print('All 60 models, rotation, undo, precision, collection, curves and reveal OK')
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
