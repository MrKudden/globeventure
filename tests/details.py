"""Quick checks for maps, persistence and atlas."""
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
    ev("""async()=>{
      await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;
      localStorage.setItem('globeventure-audio',JSON.stringify({music:0,ambience:0,effects:43}))
    }""")
    p.wait_for_function('!!navigator.serviceWorker.controller')
    p.reload()
    ev("""()=>{
      window.heard=[];
      const proto=AudioBufferSourceNode.prototype,start=proto.start;
      proto.start=function(t,o,d){
        if(d){
          const a=this.buffer.getChannelData(0).subarray(Math.round(o*this.context.sampleRate),Math.round((o+d)*this.context.sampleRate));
          if(!a.some(x=>Math.abs(x)>.01)||a.some(x=>Math.abs(x)>.85))throw Error('Silent or excessive peak');
          heard.push(Object.keys(cues242).find(k=>cues242[k][0]===Math.round(o*1000)));
        }
        return start.apply(this,arguments)
      };
    }""")
    p.keyboard.press('Shift')
    ev("setup();start();s.city='Stockholm';render()")
    p.wait_for_function("sound12.sambaBus().ctx.state==='running'")
    def check(code,expected):
        ev('heard.length=0;'+code)
        if expected:
            p.wait_for_function('heard.length>0')
        p.wait_for_timeout(145)
        assert ev('heard')==([expected] if expected else []),(code,ev('heard'))
    check("sound12.effect('click')",'click')
    check('passport()','page')
    check("document.querySelectorAll('.booktabs button')[1].click()",'page')
    check("modal.close();buy('Fika',1,5,0,1)",'buy')
    check("modal.close();s.cash+=100;s.earned+=100;render();sound12.effect('reward')",'pay')
    check("s.cash+=100;s.earned+=100;s.career.Test=100;render()",'level')
    check("s.cash+=250;s.xp+=60;render()",'quest')
    check("sound12.effect('travel');sound12.effect('stamp')",'arrival')
    for cue in ['travel','stamp','correct','incorrect','reward']:
        check(f"sound12.effect('click');sound12.effect('{cue}')",cue)
    check("sound12.set('muted',true);sound12.effect('stamp')",None)
    check("sound12.set('muted',false);sound12.set('effects',0);sound12.effect('buy')",None)
    assert ev("""async()=>!!await (await caches.open('globeventure-0251rs')).match('./assets/sfx/details.wav')""")
    assert not errors,errors
    print('All cue regions, priority, purchases, progression, passport, mute and offline cache OK')
    browser.close()
