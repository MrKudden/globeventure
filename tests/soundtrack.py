"""Exercise real MP3 decoding, scene routing, looping and lazy cache."""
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
    p.add_init_script("""(()=>{
      const proto=AudioBufferSourceNode.prototype,start=proto.start;
      const connect=AudioNode.prototype.connect;
      window.count=0;
      AudioNode.prototype.connect=function(node,...args){
        this.outputNode=node;return connect.call(this,node,...args);
      };
      proto.start=function(...args){
        if(this.loop&&this.buffer.duration>60){
          window.previous=window.current;window.current=this;
          window.track=window.lastSong;window.count++;
        }
        return start.apply(this,args);
      };
      const fetch0=window.fetch;
      window.fetch=(url,...args)=>{
        if(String(url).includes('assets/music/'))window.lastSong=url.split('/').pop();
        return fetch0(url,...args)
      };
    })()""")
    p.goto(url)
    ev("""async()=>{
      await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;
      localStorage.setItem('globeventure-audio',JSON.stringify({music:41,ambience:19,effects:66,muted:false}))
    }""")
    p.wait_for_function('!!navigator.serviceWorker.controller')
    p.reload()
    def cached():
        return ev("""async()=> (await (await caches.open('globeventure-0240')).keys())
          .filter(r=>r.url.includes('assets/music/')).length""")
    def song(name):
        p.wait_for_function("name=>window.track===name",arg=name+'.mp3')
        assert ev("current.loopStart===2&&current.loopEnd===current.buffer.duration&&current.buffer.numberOfChannels===2")
    assert cached()==0
    p.keyboard.press('Shift')
    song('menu')
    assert cached()==1
    assert ev('Math.abs(sound12.sambaBus().music.gain.value-.41)<.03')
    # Fast forward through a real loop boundary in the menu.
    ev('current.playbackRate.value=8')
    p.wait_for_timeout(11700)
    assert ev('count===1&&current.outputNode.gain.value>.99')
    ev("current.playbackRate.value=1;setup();start();s.city='Stockholm';render()")
    song('stockholm')
    p.wait_for_timeout(850)
    assert ev('current.outputNode.gain.value>.2&&current.outputNode.gain.value<.8&&previous.outputNode.gain.value>.2')
    p.wait_for_timeout(1350)
    assert ev('current.outputNode.gain.value>.99&&previous.outputNode.gain.value<.01')
    ev("show('Test','<p>Test</p>',[])")
    p.wait_for_timeout(400)
    assert ev("count===2")
    ev("modal.close();world()")
    song('menu')
    ev("modal.close()")
    song('stockholm')
    print('Menu, loop, dialog, atlas and crossfade OK')
    for city,name in zip(ev('playableCities'),'stockholm london paris rome cairo tokyo bangkok sydney new-york rio kiruna'.split(),strict=True):
        ev("city=>{s.city=city;render()}",city)
        song(name)
        p.wait_for_timeout(400)
    assert cached()==12
    ev("s.city='Rio';render();save()")
    song('rio')
    ev('window.mark=count;rioCabinRound(0,()=>{})')
    p.wait_for_timeout(450)
    assert ev('mark===count&&current.outputNode.outputNode.gain.value===1')
    ev('modal.close();rioBeatRound(0,()=>{})')
    # WebKit's audio clock can lag wall time on a busy runner.
    def settle(delay):
        p.wait_for_function('t=>current.context.currentTime>=t',arg=ev('current.context.currentTime')+delay)
        print(ev('[mark,count,current.outputNode.outputNode.gain.value,sound12.sambaBus().music.gain.value,current.context.state]'))
    settle(.85)
    assert ev('mark===count&&current.outputNode.outputNode.gain.value<.01&&sound12.sambaBus().music.gain.value>.4')
    ev("modal.close();sound12.set('effects',30);sound12.set('ambience',16);sound12.set('music',58)")
    settle(2.4)
    assert ev('mark===count&&current.outputNode.outputNode.gain.value>.99&&Math.abs(sound12.sambaBus().music.gain.value-.58)<.01')
    ev("sound12.set('muted',true)")
    settle(.6)
    assert ev('sound12.sambaBus().music.gain.value<.01')
    ev("sound12.set('muted',false);window.dispatchEvent(new Event('pagehide'))")
    p.wait_for_function("current.context.state==='suspended'")
    ev("window.dispatchEvent(new Event('pageshow'))")
    p.keyboard.press('Shift')
    p.wait_for_function("current.context.state==='running'")
    print('Eleven cities, Rio isolation, controls and suspend OK')
    offline(p,server)
    p.reload()
    p.click('#resume')
    song('rio')
    assert ev("s.city==='Rio'&&JSON.parse(localStorage.getItem('globeventure-audio')).ambience===16")
    # Simulate cache eviction while offline. No stale city soundtrack or page error.
    ev("""async()=>{
      await (await caches.open('globeventure-0240')).delete('./assets/music/paris.mp3');
      s.city='Paris';render()
    }""")
    p.wait_for_function('current.outputNode.gain.value<.01&&current.context.currentTime>2.5')
    assert ev("track==='rio.mp3'&&count===1")
    assert not errors,errors
    print('Offline resume OK')
    browser.close()
