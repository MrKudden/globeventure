"""Render the production Rio ensemble at each tempo using browser Web Audio."""
import hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser235 import engine

pack=Path('assets/samba/bateria-cc0.wav')
assert hashlib.sha256(pack.read_bytes()).hexdigest()=='f884b997931742446963693e0532990de4bdda36cbdbef77b2a1e573e6e36aff'
assert not Path('assets/samba/bateria.wav').exists()
with sync_playwright() as pw:
    browser=getattr(pw,engine).launch()
    p=browser.new_page()
    p.route('https://rio.test/**',lambda route: route.fulfill(path=pack,content_type='audio/wav')
            if route.request.url.endswith('/'+str(pack)) else route.fulfill(body='<dialog open></dialog>',content_type='text/html'))
    p.goto('https://rio.test/')
    p.evaluate("""()=>{
      window.modal=document.querySelector('dialog');
      window.sound12={sambaBus:()=>window.bus};
      window.tick=null;window.setInterval=fn=>{window.tick=fn};
      performance.now=()=>window.clock;
    }""")
    p.add_script_tag(path='samba.js')
    for period in [1100,1000,910,830,760]:
        result=p.evaluate("""async period=>{
          const ctx=new OfflineAudioContext(1,48000*12,48000);
          window.bus={ctx,music:ctx.destination,effects:ctx.destination};
          // Offline contexts stay suspended until rendering starts.
          Object.defineProperty(ctx,'state',{value:'running'});
          const ids=new Set(),orig=ctx.createBufferSource.bind(ctx);
          ctx.createBufferSource=()=>{
            const n=orig(),start=n.start.bind(n);
            n.start=(t,o,d)=>{
              const a=n.buffer.getChannelData(0).subarray(Math.round(o*48000),Math.round((o+d)*48000));
              if(!a.some(x=>Math.abs(x)>.3)||Math.abs(a.at(-1))>.001)throw Error('Bad cut '+o);
              ids.add(o);start(t,o,d);
            };
            return n;
          };
          if(!await samba238.prepare())throw Error('decode');
          window.clock=0;
          const band=samba238.ensemble(modal,period,Array.from({length:8},(_,pulse)=>({pulse,id:pulse%3})));
          ctx.getOutputTimestamp=()=>({performanceTime:clock,contextTime:clock/1000});
          band.begin('demo',2600);
          for(window.clock=35;clock<11500;window.clock+=35)tick();
          const samples=(await ctx.startRendering()).getChannelData(0);
          band.stop();
          return [ids.size,samples.reduce((m,x)=>Math.max(m,Math.abs(x)),0)];
        }""",period)
        print(engine,period,result)
        assert result[0]==8 and .45<result[1]<1
    browser.close()
