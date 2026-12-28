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
    ev("setup();start();s.cash=12345;save()")
    p.reload()
    p.click('#resume')
    assert ev('s.cash===12345')
    assert ev("""async()=>{
      for(const city of playableCities){
        s.city=city;render();await $('city').decode()
      }
      return playableCities.length
    }""")==11
    ev('world()')
    assert p.locator('.atlas21').is_visible()
    assert not errors,errors
    print('Save, eleven maps and atlas OK')
    browser.close()
