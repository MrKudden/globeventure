"""Run from repo root with python tests/cairo.py (Playwright and Chromium)."""
import functools
import shutil
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=Path.cwd()))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(viewport={'width':390,'height':844})
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
    ev = p.evaluate

    # Execute v0.13 under the same origin before loading the new version.
    def old(route):
        path = route.request.url.split('?')[0].removeprefix(url) or 'index.html'
        if path in ('index.html','game.js','style.css','rome.js','paris.js','audio.js'):
            data = subprocess.check_output(['git','show','82f4545:'+path])
            route.fulfill(body=data,content_type={'html':'text/html','css':'text/css','js':'text/javascript'}[path.split('.')[-1]]+'; charset=utf-8')
        else:
            route.continue_()
    p.route('**/*',old)
    p.goto(url)
    assert '0.13' in p.title()
    ev("setup();$('startcity').value='Rom';start();s.romeQuest=true;s.career.Mat=25;s.xp=70;save()")
    before = ev('JSON.stringify(s)')
    p.unroute('**/*',old)
    p.reload()
    p.click('#resume')
    assert ev('JSON.stringify(s)') == before
    print('v0.13 save OK')
    ev("""() => {
      const sets=[cityKnowledge11.Kairo,...['giza','sphinx','tahrir','citadel','khan','azhar','nileGuide','foodTrail','cairoMuseum','cairoMarket'].map(k=>banks[k]),interview11.cairoMuseum,interview11.cairoMarket];
      const sizes=[100,25,25,25,25,25,25,20,20,100,100,40,40];
      const all=sets.flat();
      if(sets.some((b,i)=>b.length!==sizes[i]) || new Set(all.map(q=>q.t)).size!==570 ||
        all.some(q=>!q.t || q.a.length!==3 || new Set(q.a).size!==3 || !q.a[q.c] || q.a.some(x=>!x.trim()))) throw Error('Invalid questions');
    }""")
    p.add_script_tag(content=Path('tests/cairo-flows.js').read_text())
    ev('checkCairo()')
    print('570 questions, cities, routes, jobs, games, quests, meals and rest OK')
    p.reload()
    p.click('#resume')
    assert ev('s.city==="Kairo" && s.foodTrail && s.nileGuide && s.records.Fyndrestaurering===4')
    for w,h in [(390,844),(844,390),(320,568),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert ev("document.body.scrollWidth <= innerWidth && document.querySelectorAll('.cairoList .pin[data-city=Kairo]').length===13")
        p.locator('[data-place="Kairos flygplats"]').click(timeout=3000)
        assert ev("$('title').textContent==='Världsatlas'")
        ev("modal.close()")
    p.set_viewport_size(dict(width=390,height=844))
    ev("localStorage.removeItem(key);home()")
    p.locator('button[onclick="setup()"]').click()
    p.select_option('#startcity','Kairo')
    p.locator('button[onclick="start()"]').click()
    p.locator('[data-place="Nadias museiverkstad"]').click()
    p.get_by_text('Restaurera fynd',exact=True).click()
    p.get_by_text('Starta passet',exact=True).click()
    p.locator('#fragments button').first.click()
    ev('modal.close()')
    assert ev('s.earned===0 && Object.keys(s.jobs).length===0')
    print('Mobile, landscape, desktop, new game and cancellation OK')
    ev("async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready}")
    p.context.set_offline(True)
    p.reload()
    p.click('#resume')
    assert ev("s.city==='Kairo' && banks.cairoMuseum.length===100")
    assert not errors, errors
    print('Offline OK, no JS or HTTP errors')
    browser.close()
server.shutdown()
