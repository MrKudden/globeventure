"""Living Cities audio lifecycle and decoding checks."""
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
      localStorage.setItem('globeventure-audio',JSON.stringify({music:0,ambience:32,effects:48}))
    }""")
    p.wait_for_function('!!navigator.serviceWorker.controller')
    p.reload()
    ev("""()=>{
      window.files=[];window.voices=[];window.names=new Map();
      const f=fetch;
      window.fetch=(url,...args)=>{
        if(String(url).includes('assets/ambience/'))files.push(url);
        return f(url,...args)
      };
      const proto=AudioBufferSourceNode.prototype,start=proto.start;
      proto.start=function(...args){
        if(args.length===3)return start.apply(this,args);
        voices.push(this);this.addEventListener('ended',()=>voices.splice(voices.indexOf(this),1));
        return start.apply(this,args)
      };
    }""")
    p.keyboard.press('Shift')
    p.wait_for_timeout(350)
    assert ev('!files.length')
    ev("setup();start();s.city='Stockholm';render()")
    p.wait_for_function('voices.length===1')
    assert ev("files.join()==='assets/ambience/pier.mp3'&&voices[0].loopStart>1")
    ev("show('Test','',[])")
    p.wait_for_timeout(400)
    assert ev('files.length===1')
    ev("modal.close();s.city='London';render()")
    p.wait_for_function('voices.length===3')
    p.wait_for_function('voices.length===2')
    p.wait_for_function("voices.some(x=>!x.loop)",timeout=16000)
    ev("sound12.set('ambience',0)")
    p.wait_for_function('voices.length===0')
    print('Lazy load, loop, overlap, event, cleanup OK')
    ev("s.city='Rio';render();save();sound12.set('ambience',32)")
    p.wait_for_function('voices.length===2')
    ev("rioBeatRound(0,()=>{})")
    p.wait_for_function('voices.length===0')
    ev("modal.close()")
    p.wait_for_function('voices.length===2')
    ev("sound12.set('muted',true)")
    p.wait_for_function('voices.length===0')
    assert ev("""async()=>{
      const files=new Set();
      for(const city of playableCities){
        const [beds,events]=citySounds241[city];
        for(const name of [...Object.keys(beds),...events])files.add(name)
      }
      const ctx=sound12.sambaBus().ctx;
      for(const name of files){
        const bytes=await (await fetch('assets/ambience/'+name+'.mp3')).arrayBuffer();
        const b=await ctx.decodeAudioData(bytes);
        if(b.numberOfChannels!==1||!b.getChannelData(0).some(x=>Math.abs(x)>.01))throw Error(name);
      }
      return files.size
    }""")==26
    offline(p,server)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Rio'&&sound12.sambaBus().muted")
    ev("""()=>{
      window.offlineBeds=0;
      const proto=AudioBufferSourceNode.prototype,start=proto.start;
      proto.start=function(...args){
        if(this.loop&&this.buffer.duration<30)offlineBeds++;
        return start.apply(this,args)
      };
      sound12.set('muted',false)
    }""")
    p.wait_for_function('offlineBeds===2')
    p.wait_for_function("sound12.sambaBus().ctx.state==='running'")
    p.wait_for_timeout(600)
    assert ev("""async()=>!!await (await caches.open('globeventure-0251rs')).match('./assets/ambience/surf.mp3')""")
    assert not errors,errors
    print('Eleven profiles, all recordings, Rio pause, saved mute and offline OK')
    browser.close()
