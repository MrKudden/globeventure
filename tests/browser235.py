"""Shared browser selection, offline server and pointer transport."""
import os
from http.server import SimpleHTTPRequestHandler

engine=os.environ.get('ENGINE','chromium')

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def do_GET(self):
        if getattr(self.server,'offline',False):
            self.close_connection=True
            return
        super().do_GET()

def offline(p,server):
    server.offline=True
    if engine=='chromium':
        p.context.set_offline(True)

class Gestures:
    def __init__(self,page):
        self.p=page
        self.cdp=page.context.new_cdp_session(page) if engine=='chromium' else None
    def send(self,method,args):
        if self.cdp:
            self.cdp.send(method,args)
            return
        # WebKit has no CDP. Use its native mouse pointer for drags.
        kind,pts=args['type'],args['touchPoints']
        if len(pts)==2 or getattr(self,'pinch',False):
            self.pinch=bool(pts)
            self.p.evaluate("""([kind,pts])=>{
              const stage=document.querySelector('.stage21');
              // Synthetic two-finger events don't own real capture handles.
              stage.setPointerCapture=()=>{};
              try{
                for(const pt of pts.length?pts:[{id:0},{id:1}]){
                  stage.querySelector('canvas').dispatchEvent(new PointerEvent(
                    {touchStart:'pointerdown',touchMove:'pointermove',touchEnd:'pointerup'}[kind],
                    {pointerId:pt.id+10,button:0,pointerType:'touch',clientX:pt.x,clientY:pt.y,bubbles:true}));
                }
              }finally{delete stage.setPointerCapture}
            }""",[kind,pts])
        elif pts:
            self.p.mouse.move(pts[0]['x'],pts[0]['y'])
            if kind=='touchStart':
                self.p.mouse.down()
        else:
            if kind=='touchCancel':
                self.p.evaluate("""document.querySelector('.held').dispatchEvent(new PointerEvent('pointercancel',{pointerId:1}))""")
            self.p.mouse.up()
